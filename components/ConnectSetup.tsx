"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";

const API = "https://n8n.smartcoreinfosys.com/webhook/client-onboarding";
const INBOX = "https://chat.smartcoreinfosys.com";

const STEPS = ["Your business", "Menu and team", "Your AI", "WhatsApp"];
const DEFAULT_MENU = ["Prices", "Place an order", "Opening hours", "Talk to a person"];
const MAX_MENU = 10;
const MAX_TEAMS = 5;
const MAX_STAFF = 10;
const MIN_CODE = 32;

const PROVIDERS = [
  {
    id: "gemini",
    name: "Google Gemini",
    note: "Get a key at aistudio.google.com",
    link: "Create a Google Gemini key",
    href: "https://aistudio.google.com/apikey",
  },
  {
    id: "openai",
    name: "OpenAI (ChatGPT)",
    note: "Get a key at platform.openai.com. This is separate from a ChatGPT subscription.",
    link: "Create an OpenAI key",
    href: "https://platform.openai.com/api-keys",
  },
  {
    id: "anthropic",
    name: "Anthropic (Claude)",
    note: "Get a key at platform.claude.com. This is separate from a Claude subscription.",
    link: "Create an Anthropic key",
    href: "https://platform.claude.com/settings/keys",
  },
];

const TEAM_FIELDS = [
  { key: "name", label: "Team name", max: 40, placeholder: "Sales" },
  { key: "handles", label: "What should this team handle?", max: 200, placeholder: "prices and new orders" },
  { key: "emails", label: "Staff emails, separated by commas", max: 900, placeholder: "ada@example.com, emeka@example.com" },
] as const;

type Step = 1 | 2 | 3 | 4 | 5;
type MenuItem = { id: string; value: string };
type Team = { id: string; name: string; handles: string; emails: string };
type Draft = {
  about: string;
  hours: string;
  location: string;
  faqs: string;
  collect: string;
  menu: MenuItem[];
  teams: Team[];
};
type SavedDraft = Partial<Omit<Draft, "menu" | "teams">> & { menu?: string[]; teams?: Partial<Omit<Team, "id">>[] };

type Reply = {
  ok: boolean;
  problem?: string;
  stage?: string;
  missed?: string[];
  bot?: boolean;
  business?: string;
  email?: string;
  appId?: string;
  configId?: string;
  version?: string;
};

type SignupSession = { waba_id: string; business_id?: string; phone_number_id?: string };
type FacebookSdk = {
  init(options: Record<string, unknown>): void;
  login(callback: (r?: { authResponse?: { code?: string } | null }) => void, options: Record<string, unknown>): void;
};

declare global {
  interface Window {
    FB?: FacebookSdk;
    fbAsyncInit?: () => void;
  }
}

type Phase = { name: "loading" } | { name: "stopped"; text: string; retry: boolean } | { name: "ready" };

let lastId = 0;
const newId = (prefix: string) => `${prefix}-${++lastId}`;
const menuItem = (value = ""): MenuItem => ({ id: newId("menu"), value });
const team = (t: Partial<Omit<Team, "id">> = {}): Team => ({
  id: newId("team"),
  name: t.name || "",
  handles: t.handles || "",
  emails: t.emails || "",
});

const splitEmails = (v: string) => v.split(/[\s,;]+/).filter(Boolean);
const menuValues = (d: Draft) => d.menu.map((m) => m.value.trim()).filter(Boolean);
const teamValues = (d: Draft) =>
  d.teams.map((t) => ({ id: t.id, name: t.name.trim(), handles: t.handles.trim(), emails: t.emails.trim() }));

const emptyDraft: Draft = {
  about: "",
  hours: "",
  location: "",
  faqs: "",
  collect: "their name, email and what they need",
  menu: [],
  teams: [],
};

// Drafts stay in this browser tab only. The API key is never stored.
const draftKey = (code: string) => `setup-${code}`;

function loadDraft(code: string): Draft {
  let saved: SavedDraft | null = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(draftKey(code)) || "null");
  } catch {}
  return {
    about: saved?.about ?? emptyDraft.about,
    hours: saved?.hours ?? emptyDraft.hours,
    location: saved?.location ?? emptyDraft.location,
    faqs: saved?.faqs ?? emptyDraft.faqs,
    collect: saved?.collect ?? emptyDraft.collect,
    menu: (saved?.menu?.length ? saved.menu : DEFAULT_MENU).slice(0, MAX_MENU).map(menuItem),
    teams: (saved?.teams ?? []).slice(0, MAX_TEAMS).map(team),
  };
}

function saveDraft(code: string, d: Draft) {
  try {
    const { about, hours, location, faqs, collect } = d;
    const teams = teamValues(d).map(({ name, handles, emails }) => ({ name, handles, emails }));
    sessionStorage.setItem(draftKey(code), JSON.stringify({ about, hours, location, faqs, collect, menu: menuValues(d), teams }));
  } catch {}
}

function clearDraft(code: string) {
  try {
    sessionStorage.removeItem(draftKey(code));
  } catch {}
}

async function send(code: string, data: Record<string, unknown>): Promise<Reply> {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, code }),
  });
  if (!res.ok) throw new Error(`status ${res.status}`);
  return res.json();
}

export default function ConnectSetup() {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [info, setInfo] = useState<Reply>({ ok: false });
  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [provider, setProvider] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState<{ text: string; field?: string } | null>(null);
  const [busy, setBusy] = useState(""); // what the main button says while we wait
  const [facebook, setFacebook] = useState<"loading" | "ready" | "unavailable">("loading");
  const [missed, setMissed] = useState<string[]>([]);
  const [botOff, setBotOff] = useState(false);

  const code = useRef("");
  const busyRef = useRef(false);
  const mainRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const moveToStep = useRef(false);
  const focusNext = useRef("");

  // Facebook sends the login code and the WhatsApp details separately, in either order.
  const fbCode = useRef("");
  const session = useRef<SignupSession | null>(null);
  const waitTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const working = useCallback((label: string) => {
    busyRef.current = true;
    setBusy(label);
  }, []);
  const ready = useCallback(() => {
    busyRef.current = false;
    setBusy("");
  }, []);
  const fail = useCallback((text?: string, field?: string) => setError(text ? { text, field } : null), []);
  const goTo = useCallback((n: Step) => {
    setError(null);
    moveToStep.current = true;
    setStep(n);
  }, []);

  // Open the client's setup from the code after the "#".
  useEffect(() => {
    let active = true;
    const current = window.location.hash.replace("#", "").trim();
    code.current = current;

    function onHashChange() {
      const next = window.location.hash.replace("#", "").trim();
      // In-page links such as "Skip to content" replace the code. Put it back so a refresh still works.
      if (current.length >= MIN_CODE && next.length < MIN_CODE) {
        window.history.replaceState(window.history.state, "", `#${current}`);
      } else if (next !== current) {
        window.location.reload();
      }
    }
    window.addEventListener("hashchange", onHashChange);

    if (current.length < MIN_CODE) {
      setPhase({ name: "stopped", text: "Open the full link that Smartcore Infosys sent you.", retry: false });
    } else {
      send(current, { action: "check" })
        .then((r) => {
          if (!active) return;
          if (!r.ok) return setPhase({ name: "stopped", text: r.problem || "", retry: false });
          setInfo(r);
          setDraft(loadDraft(current));
          setStep(r.stage === "connected" ? 5 : r.stage === "ready" ? 4 : 1);
          setPhase({ name: "ready" });
        })
        .catch(() => {
          if (active) setPhase({ name: "stopped", text: "Check your internet connection and try again.", retry: true });
        });
    }
    return () => {
      active = false;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  // Move to the new step's heading, but not when the page first opens.
  useEffect(() => {
    if (!moveToStep.current) return;
    moveToStep.current = false;
    mainRef.current?.scrollIntoView();
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (!error) return;
    if (error.field) document.getElementById(error.field)?.focus();
    else errorRef.current?.scrollIntoView({ block: "center" });
  }, [error]);

  useEffect(() => {
    if (!focusNext.current) return;
    document.getElementById(focusNext.current)?.focus();
    focusNext.current = "";
  }, [draft]);

  /* ---------- Your business, menu and team ---------- */

  function update(patch: Partial<Draft>) {
    const next = { ...draft, ...patch };
    if (!busyRef.current) setError(null);
    setDraft(next);
    saveDraft(code.current, next);
  }

  function addMenu() {
    const item = menuItem();
    focusNext.current = item.id;
    update({ menu: [...draft.menu, item] });
  }

  function addTeam() {
    const t = team();
    focusNext.current = `${t.id}-name`;
    update({ teams: [...draft.teams, t] });
  }

  function submitBusiness(e: React.FormEvent) {
    e.preventDefault();
    if (draft.about.trim().length < 20) return fail("Describe what your business does in a sentence or two.", "about");
    goTo(2);
  }

  function submitMenu(e: React.FormEvent) {
    e.preventDefault();
    const seen = new Set<string>();
    for (const t of teamValues(draft)) {
      if (!t.name && !t.handles && !t.emails) continue;
      if (!t.name) return fail("Give this team a name, or remove it.", `${t.id}-name`);
      if (seen.has(t.name.toLowerCase())) return fail("Two teams have the same name. Change one of them.", `${t.id}-name`);
      seen.add(t.name.toLowerCase());
      const staff = splitEmails(t.emails);
      const bad = staff.find((x) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x));
      if (bad) return fail(`Check this email address: ${bad}`, `${t.id}-emails`);
      if (staff.length > MAX_STAFF) return fail("Add up to 10 staff per team here. You can invite more later.", `${t.id}-emails`);
    }
    goTo(3);
  }

  /* ---------- AI key ---------- */

  async function submitKey(e: React.FormEvent) {
    e.preventDefault();
    if (busyRef.current) return;
    const key = apiKey.trim();
    if (!provider) return fail("Choose an AI provider.");
    if (key.length < 20 || /\s/.test(key)) return fail("Paste the whole API key.", "key");
    setError(null);
    working("Testing and saving");
    try {
      const { about, hours, location, faqs, collect } = draft;
      const r = await send(code.current, {
        action: "setup",
        about,
        hours,
        location,
        faqs,
        collect,
        menu: menuValues(draft),
        teams: teamValues(draft)
          .filter((t) => t.name)
          .map((t) => ({ name: t.name, handles: t.handles, emails: splitEmails(t.emails) })),
        ai: { provider, key },
      });
      ready();
      if (!r.ok) return fail(r.problem);
      setApiKey("");
      clearDraft(code.current);
      setMissed(r.missed ?? []);
      goTo(r.stage === "connected" ? 5 : 4);
    } catch {
      ready();
      fail(
        "The connection dropped before we got a reply. Check your internet, then refresh this page to see whether your setup was saved.",
      );
    }
  }

  /* ---------- WhatsApp connection (Meta Embedded Signup, same settings as Chatwoot) ---------- */

  const { appId, configId, version } = info;

  useEffect(() => {
    if (phase.name !== "ready" || step !== 4) return;
    if (!appId || !configId) {
      setFacebook("unavailable");
      return fail("WhatsApp connection is not available right now. Please contact Smartcore Infosys.");
    }
    if (window.FB) return setFacebook("ready");
    window.fbAsyncInit = () => {
      window.FB?.init({ appId, autoLogAppEvents: true, xfbml: false, version });
      setFacebook("ready");
    };
    if (document.getElementById("fbsdk")) return;
    const s = document.createElement("script");
    s.id = "fbsdk";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://connect.facebook.net/en_US/sdk.js";
    s.onerror = () => {
      s.remove();
      setFacebook("unavailable");
      fail("Facebook could not load. Turn off any ad blocker, check your internet and refresh the page. Your setup is saved.");
    };
    document.head.append(s);
  }, [phase.name, step, appId, configId, version, fail]);

  const finish = useCallback(async () => {
    const c = fbCode.current;
    const s = session.current;
    if (!c || !s) return;
    clearTimeout(waitTimer.current);
    fbCode.current = "";
    session.current = null;
    setError(null);
    working("Connecting your number");
    try {
      const r = await send(code.current, {
        action: "whatsapp",
        fb_code: c,
        waba_id: s.waba_id,
        business_id: s.business_id,
        phone_number_id: s.phone_number_id,
      });
      ready();
      if (!r.ok) return fail(r.problem);
      setBotOff(r.bot === false);
      goTo(5);
    } catch {
      ready();
      fail("The connection dropped before we got a reply. Refresh this page to see whether WhatsApp was connected.");
    }
  }, [working, ready, fail, goTo]);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      let host: string;
      try {
        host = new URL(e.origin).hostname;
      } catch {
        return;
      }
      if (host !== "facebook.com" && !host.endsWith(".facebook.com")) return;
      let d = e.data;
      if (typeof d === "string") {
        try {
          d = JSON.parse(d);
        } catch {
          return;
        }
      }
      if (d?.type !== "WA_EMBEDDED_SIGNUP") return;
      if (/^FINISH/.test(d.event) && d.data?.waba_id) {
        session.current = d.data;
        finish();
      }
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(waitTimer.current);
    };
  }, [finish]);

  function connect() {
    if (busyRef.current || !window.FB) return;
    setError(null);
    session.current = null;
    fbCode.current = "";
    working("Waiting for Facebook");
    // Facebook's SDK rejects async callbacks, so this one must stay a plain function.
    window.FB.login(
      (r) => {
        if (!r?.authResponse?.code) {
          ready();
          return fail("The Facebook window closed before WhatsApp was connected. You can try again now.");
        }
        fbCode.current = r.authResponse.code;
        clearTimeout(waitTimer.current);
        if (session.current) {
          finish();
          return;
        }
        waitTimer.current = setTimeout(() => {
          if (session.current || !busyRef.current) return;
          ready();
          fail("Facebook closed before the last step. Please connect again and continue until it says you have finished.");
        }, 8000);
      },
      {
        config_id: configId,
        response_type: "code",
        override_default_response_type: true,
        extras: { setup: {}, featureType: "whatsapp_business_app_onboarding", sessionInfoVersion: "3" },
      },
    );
  }

  /* ---------- Page ---------- */

  const invalid = (id: string) => (error?.field === id ? true : undefined);
  const back = (n: Step) => (
    <button type="button" className="btn btn--ghost" onClick={() => !busyRef.current && goTo(n)}>
      Back
    </button>
  );
  const chosen = PROVIDERS.find((p) => p.id === provider);
  const isReady = phase.name === "ready";
  const withPreview = isReady && step <= 2;

  const title = isReady
    ? `Set up the WhatsApp assistant for ${info.business}`
    : phase.name === "loading"
      ? "Opening your setup page"
      : phase.retry
        ? "The page could not load"
        : "This page needs a valid link";
  const lede = isReady
    ? "It answers your customers, collects their details and passes them to your team. Allow about 15 minutes."
    : phase.name === "loading"
      ? "This takes a moment."
      : phase.text;

  return (
    <>
      <div className="setup-hero" aria-live={isReady ? "off" : "polite"}>
        <Hero title={title} lede={lede} contactHref="/#contact">
          {phase.name === "stopped" && phase.retry && (
            <button type="button" className="btn btn--light" onClick={() => window.location.reload()}>
              Try again
            </button>
          )}
        </Hero>
      </div>

      <main id="main" ref={mainRef} className={`wrap setup ${withPreview ? "setup--preview" : ""}`}>
        <div className="setup__main">
          {isReady && (
            <>
              <ol className="setup-steps">
                {STEPS.map((label, i) => (
                  <li
                    key={label}
                    className={i + 1 < step ? "is-done" : i + 1 === step ? "is-now" : undefined}
                    aria-current={i + 1 === step ? "step" : undefined}
                  >
                    {label}
                  </li>
                ))}
              </ol>

              {step === 1 && (
                <form className="setup-step" noValidate onSubmit={submitBusiness}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    Tell the assistant about your business
                  </h2>
                  <p>It only tells customers what you write here, so include anything they often need to know.</p>
                  <div className="field">
                    <label htmlFor="about">What does your business do?</label>
                    <p className="form__hint" id="about-hint">
                      Your products or services, and who they are for.
                    </p>
                    <textarea
                      id="about"
                      rows={4}
                      maxLength={2000}
                      required
                      aria-describedby="about-hint"
                      aria-invalid={invalid("about")}
                      value={draft.about}
                      onChange={(e) => update({ about: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="hours">Opening hours</label>
                    <input
                      id="hours"
                      maxLength={200}
                      placeholder="Monday to Saturday, 8am to 6pm"
                      value={draft.hours}
                      onChange={(e) => update({ hours: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="location">Location or delivery area (optional)</label>
                    <input id="location" maxLength={300} value={draft.location} onChange={(e) => update({ location: e.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor="faqs">Questions customers often ask, with your answers (optional)</label>
                    <p className="form__hint" id="faqs-hint">
                      Include prices only if the assistant may share them.
                    </p>
                    <textarea
                      id="faqs"
                      rows={7}
                      maxLength={6000}
                      aria-describedby="faqs-hint"
                      placeholder="Do you deliver? Yes, within Onitsha the same day."
                      value={draft.faqs}
                      onChange={(e) => update({ faqs: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="collect">What should it ask each customer for?</label>
                    <input id="collect" maxLength={300} value={draft.collect} onChange={(e) => update({ collect: e.target.value })} />
                  </div>
                  <div className="btn-row">
                    <button className="btn btn--primary">Continue to menu and team</button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <form className="setup-step" noValidate onSubmit={submitMenu}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    Choose the menu and your team
                  </h2>
                  <fieldset>
                    <legend>Menu options</legend>
                    <p className="form__hint">Customers tap these to start. Up to 10, each no longer than 24 characters.</p>
                    {draft.menu.map((m) => (
                      <div className="field setup-row" key={m.id}>
                        <input
                          id={m.id}
                          maxLength={24}
                          aria-label="Menu option"
                          value={m.value}
                          onChange={(e) =>
                            update({ menu: draft.menu.map((x) => (x.id === m.id ? { ...x, value: e.target.value } : x)) })
                          }
                        />
                        <button
                          type="button"
                          className="setup-remove"
                          aria-label={m.value.trim() ? `Remove ${m.value.trim()}` : "Remove empty option"}
                          onClick={() => update({ menu: draft.menu.filter((x) => x.id !== m.id) })}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    {draft.menu.length < MAX_MENU && (
                      <button type="button" className="btn btn--ghost" onClick={addMenu}>
                        Add an option
                      </button>
                    )}
                  </fieldset>
                  <fieldset>
                    <legend>Teams (optional)</legend>
                    <p className="form__hint">
                      The assistant passes each chat to the right team. Staff get an email invitation to join.
                    </p>
                    {draft.teams.map((t) => (
                      <div className="setup-team" key={t.id}>
                        {TEAM_FIELDS.map((f) => (
                          <div className="field" key={f.key}>
                            <label htmlFor={`${t.id}-${f.key}`}>{f.label}</label>
                            <input
                              id={`${t.id}-${f.key}`}
                              maxLength={f.max}
                              placeholder={f.placeholder}
                              aria-invalid={invalid(`${t.id}-${f.key}`)}
                              value={t[f.key]}
                              onChange={(e) =>
                                update({ teams: draft.teams.map((x) => (x.id === t.id ? { ...x, [f.key]: e.target.value } : x)) })
                              }
                            />
                          </div>
                        ))}
                        <button
                          type="button"
                          className="setup-remove"
                          onClick={() => update({ teams: draft.teams.filter((x) => x.id !== t.id) })}
                        >
                          Remove team
                        </button>
                      </div>
                    ))}
                    {draft.teams.length < MAX_TEAMS && (
                      <button type="button" className="btn btn--ghost" onClick={addTeam}>
                        Add a team
                      </button>
                    )}
                  </fieldset>
                  <div className="btn-row">
                    <button className="btn btn--primary">Continue to your AI</button>
                    {back(1)}
                  </div>
                </form>
              )}

              {step === 3 && (
                <form className="setup-step" noValidate autoComplete="off" onSubmit={submitKey}>
                  <h2 ref={headingRef} tabIndex={-1}>
                    Connect your AI account
                  </h2>
                  <p>The assistant uses your own AI account, and the provider bills you directly.</p>
                  <fieldset>
                    <legend>AI provider</legend>
                    {PROVIDERS.map((p) => (
                      <label className="setup-choice" key={p.id}>
                        <input
                          type="radio"
                          name="ai"
                          value={p.id}
                          checked={provider === p.id}
                          onChange={() => {
                            if (!busyRef.current) setError(null);
                            setProvider(p.id);
                          }}
                        />
                        <span>
                          <strong>{p.name}</strong>
                          {p.note}
                        </span>
                      </label>
                    ))}
                  </fieldset>
                  {chosen && (
                    <p>
                      <a href={chosen.href} target="_blank" rel="noopener noreferrer">
                        {chosen.link}
                      </a>
                    </p>
                  )}
                  <div className="field">
                    <label htmlFor="key">API key</label>
                    <p className="form__hint" id="key-hint">
                      Create one just for this assistant and set a spending limit. We test it once, then store it for your assistant only.
                    </p>
                    <input
                      id="key"
                      type="password"
                      autoComplete="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      required
                      aria-describedby="key-hint"
                      aria-invalid={invalid("key")}
                      value={apiKey}
                      onChange={(e) => {
                        if (!busyRef.current) setError(null);
                        setApiKey(e.target.value);
                      }}
                    />
                  </div>
                  <p className="form__hint">
                    Your login will be created for <strong>{info.email}</strong>. Saving means you accept our{" "}
                    <a href="/privacy/" target="_blank" rel="noopener">
                      privacy policy
                    </a>
                    .
                  </p>
                  <div className="btn-row">
                    <button className="btn btn--primary" disabled={!!busy}>
                      {busy || "Test key and save setup"}
                    </button>
                    {back(2)}
                  </div>
                </form>
              )}

              {step === 4 && (
                <section className="setup-step">
                  <h2 ref={headingRef} tabIndex={-1}>
                    Connect your WhatsApp number
                  </h2>
                  <p>Your setup is saved. Before you continue, make sure you have:</p>
                  <ul>
                    <li>The phone with your WhatsApp Business app, updated to the latest version</li>
                    <li>Your Facebook login, with full control of your business</li>
                  </ul>
                  <p>
                    A Facebook window will open. To keep using the app on your phone with the same number, choose the option to connect your
                    existing WhatsApp Business app.
                  </p>
                  {missed.length > 0 && (
                    <p className="setup-note">
                      These staff could not be invited: {missed.join(", ")}. You can invite them later from your inbox settings.
                    </p>
                  )}
                  <div className="btn-row">
                    <button type="button" className="btn btn--primary" disabled={!!busy || facebook !== "ready"} onClick={connect}>
                      {busy || (facebook === "loading" ? "Loading Facebook" : "Connect WhatsApp")}
                    </button>
                  </div>
                </section>
              )}

              {step === 5 && (
                <section className="setup-step">
                  <h2 ref={headingRef} tabIndex={-1}>
                    Your assistant is connected
                  </h2>
                  {botOff && (
                    <p className="setup-note">
                      Your number is connected, but the assistant still needs to be switched on. Smartcore Infosys will do this for you.
                    </p>
                  )}
                  <ol>
                    <li>
                      Open the invitation sent to <strong>{info.email}</strong> and set your password. If you already have a login, use that
                      one.
                    </li>
                    <li>In your WhatsApp Business app, turn off greeting and away messages so customers don&apos;t get two replies.</li>
                    <li>
                      From another phone, send &quot;Hello&quot; to your number. The assistant should reply with your menu.
                    </li>
                  </ol>
                  <div className="btn-row">
                    <a className="btn btn--primary" href={INBOX} rel="noopener">
                      Open your inbox
                    </a>
                  </div>
                </section>
              )}

              {error && (
                <p className="setup-note setup-note--error" role="alert" ref={errorRef}>
                  {error.text}
                </p>
              )}
            </>
          )}
          <p className="setup-help">
            Need help? <Link href="/#contact">Contact Smartcore Infosys</Link>
          </p>
        </div>

        {withPreview && (
          <aside className="setup-preview" aria-label="Preview">
            <h3>What your customers will see</h3>
            <div className="setup-chat">
              <p className="setup-chat__in">Hello</p>
              <div className="setup-chat__out">
                <p>
                  Hello! I am the automated assistant for {info.business || "your business"}. You can ask for a person at any time. How can
                  we help you today?
                </p>
                <ul>
                  {draft.menu
                    .filter((m) => m.value.trim())
                    .map((m) => (
                      <li key={m.id}>{m.value.trim()}</li>
                    ))}
                </ul>
              </div>
            </div>
          </aside>
        )}
      </main>
    </>
  );
}
