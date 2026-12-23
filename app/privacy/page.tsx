import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Smartcore Infosys Ltd collects, uses and protects your personal data when you contact us.",
  alternates: { canonical: "/privacy/" },
};

const WHATSAPP = "+234 916 526 2986";
const WHATSAPP_HREF = "https://wa.me/2349165262986";
const EMAIL = "hello@smartcoreinfosys.com";
const ADDRESS = "No. 39, New Market Road, Onitsha, Anambra State, Nigeria";

const purposes: [string, string][] = [
  ["Replying to your messages and enquiries", "Your request; our legitimate interest in serving customers"],
  ["Providing products, courses or services you ask for", "Performance of a contract"],
  ["Sending updates about an order, booking or service you use", "Performance of a contract"],
  ["Sending news and offers on WhatsApp or by email", "Your consent, which you can withdraw at any time"],
  ["Improving our service and training our support team", "Legitimate interest"],
  ["Meeting legal, tax and regulatory duties", "Legal obligation"],
];

const providers: [string, string, string][] = [
  [
    "Meta Platforms (WhatsApp Business Platform, Messenger, Instagram)",
    "Delivers messages between you and us",
    "Your phone number or username, profile name, message content",
  ],
  [
    "Chatwoot (self-hosted by Smartcore)",
    "Our support inbox, where our team reads and replies to your messages",
    "All conversation data in section 2",
  ],
  [
    "Google (Gemini API)",
    "Writes our automated assistant’s replies and helps route your chat to the right team",
    "Your name, your email address if you have given it, and the text of recent messages in your chat",
  ],
  ["Contabo", "Hosts the server that runs our support inbox and automated assistant", "Stored conversation data"],
  [
    "Cloudflare",
    "Protects our websites and support platform and carries traffic to them",
    "Data passing between you, our providers and our server, including IP addresses",
  ],
  ["Resend", "Sends our emails and email newsletters", "Your name, email address, email content"],
];

export default function PrivacyPage() {
  return (
    <>
      <Hero title="Privacy policy" lede="Effective 23 December 2026" contactHref="#contact" />

      <main id="main" className="wrap section">
        <article className="prose">
          <h2>1. Who we are and what this policy covers</h2>
          <p>
            This policy explains how Smartcore Infosys Ltd (&ldquo;Smartcore&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses
            and protects your personal data when you contact us. It takes effect on 23 December 2026.
          </p>
          <p>
            It covers every channel you use to reach us: WhatsApp, Facebook Messenger, Instagram direct messages, email, the chat widget on our
            websites, and the contact and enrolment forms on our website. We manage these conversations in our customer support platform at chat.smartcoreinfosys.com.
          </p>
          <p>
            We are the data controller for this information. We process it in line with the Nigeria Data Protection Act 2023 (NDPA) and other
            applicable laws.
          </p>
          <p>
            <strong>Businesses that use our platform.</strong> Other businesses can connect their own WhatsApp number to our platform,
            Smartcore Connect. When you message one of them, that business is the data controller for your conversation. We store and process
            it on their behalf and under their instructions, and each business can see only its own conversations. Contact that business first
            about your data, or contact us and we will pass your request to them.
          </p>
          <p>
            For each business that connects, we also hold its account details, its WhatsApp account and phone number identifiers, its message
            templates, and the access token that lets our platform send and receive its messages. A business can disconnect at any time and ask
            us to delete this data.
          </p>
          <p>
            <strong>Company details:</strong> Smartcore Infosys Ltd, {ADDRESS}. RC number: 8552535.
          </p>

          <h2>2. Information we collect</h2>
          <p>We only collect what we need to respond to you and serve you.</p>
          <ul>
            <li>
              <strong>Contact details:</strong> your name, phone number, WhatsApp profile name, email address, and Facebook or Instagram
              username.
            </li>
            <li>
              <strong>Message content:</strong> the text, voice notes, images, documents and other files you send us, and our replies.
            </li>
            <li>
              <strong>Conversation details:</strong> dates and times of messages, delivery and read status, and which channel you used.
            </li>
            <li>
              <strong>Information you choose to share:</strong> for example order details, course or service enquiries, or account
              information.
            </li>
            <li>
              <strong>Website chat details:</strong> if you use the chat widget, basic technical data such as your browser type and the page
              you were on.
            </li>
            <li>
              <strong>Website form details:</strong> if you use a contact or enrolment form, your name, phone or WhatsApp number, the service
              or course you are interested in, and any message you add.
            </li>
          </ul>
          <p>
            We do not ask for sensitive data such as health, religious or financial account details through chat. Please do not send
            passwords or card numbers in messages.
          </p>

          <h2>3. How we use your information</h2>
          <p>We use your information for the purposes below, each with a lawful basis under the NDPA.</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Purpose</th>
                  <th scope="col">Lawful basis</th>
                </tr>
              </thead>
              <tbody>
                {purposes.map(([purpose, basis]) => (
                  <tr key={purpose}>
                    <td data-label="Purpose">{purpose}</td>
                    <td data-label="Lawful basis">{basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            We do not sell your personal data. We do not use it for automated decisions that have legal or similarly significant effects on
            you.
          </p>

          <h2>4. Services we use to handle your messages</h2>
          <p>We rely on a small number of trusted providers. Each receives only the data it needs to provide its service.</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Provider</th>
                  <th scope="col">What it does for us</th>
                  <th scope="col">Data involved</th>
                </tr>
              </thead>
              <tbody>
                {providers.map(([name, role, data]) => (
                  <tr key={name}>
                    <td data-label="Provider">{name}</td>
                    <td data-label="What it does for us">{role}</td>
                    <td data-label="Data involved">{data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            When you message us on WhatsApp, Messenger or Instagram, Meta also processes your data under its own terms and privacy policy. See{" "}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
              WhatsApp&apos;s privacy policy
            </a>{" "}
            and{" "}
            <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">
              Meta&apos;s privacy policy
            </a>
            .
          </p>
          <p>
            <strong>Automated assistant.</strong> An automated assistant may answer your messages first. It uses Google&rsquo;s Gemini API to
            understand your message and write a reply, and it may save your name, email address and what you need to your contact record. It
            tells you that it is automated, and you can ask to speak to a person at any time. We use the paid version of this service, under
            which Google does not use your messages to improve its own products.
          </p>
          <p>
            <strong>Website forms.</strong> When you submit a contact or enrolment form on our website, it opens your own email app with your
            details filled in, and you send them to us as an email. We then handle it like any other email to us, as described in this policy.
          </p>

          <h2>5. Sharing, transfers, retention and security</h2>
          <p>
            <strong>Sharing.</strong> We share your data only with the providers in section 4, with professional advisers where needed, or
            when the law or a valid court order requires it. We never sell or rent it.
          </p>
          <p>
            <strong>International transfers.</strong> Some providers, including Meta, Google, Contabo, Cloudflare and Resend, process data outside Nigeria. Where this
            happens, we rely on the safeguards the NDPA allows, such as the provider&apos;s contractual data protection commitments.
          </p>
          <p>
            <strong>How long we keep it.</strong> We keep conversations for up to 24 months after your last message, then delete or anonymise
            them. We keep records needed for tax or legal purposes for as long as the law requires. If you unsubscribe from marketing, we keep
            only what we need to respect that choice.
          </p>
          <p>
            <strong>Security.</strong> Our support platform runs on a secured server with encrypted (HTTPS) connections. Access is limited to
            authorised staff with individual logins, and we keep regular backups. No system is completely secure, but we work to protect your
            data and will notify you and the Nigeria Data Protection Commission of any serious breach as the law requires.
          </p>

          <h2 id="your-rights">6. Your rights and how to delete your data</h2>
          <p>Under the NDPA you can ask us to:</p>
          <ul>
            <li>give you a copy of the personal data we hold about you</li>
            <li>correct data that is wrong or incomplete</li>
            <li>delete your data</li>
            <li>restrict or object to how we use it</li>
            <li>send your data to you or another organisation in a usable format</li>
            <li>withdraw consent you gave, such as for marketing messages</li>
          </ul>
          <p>
            <strong>Stop marketing messages:</strong> reply <strong>STOP</strong> on WhatsApp, or click <strong>Unsubscribe</strong> at the
            bottom of any email.
          </p>
          <p id="delete-your-data">
            <strong>Request deletion of your data:</strong>
          </p>
          <ol>
            <li>
              Send &ldquo;Delete my data&rdquo; to us on WhatsApp at <a href={WHATSAPP_HREF}>{WHATSAPP}</a>, or email{" "}
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Data deletion request")}`}>{EMAIL}</a> with the subject &ldquo;Data
              deletion request&rdquo;.
            </li>
            <li>Tell us the phone number, email or social media account you used to contact us.</li>
            <li>We may ask you to confirm your identity before acting.</li>
            <li>
              We will delete your conversations and contact details from our systems within 30 days and confirm when it is done. We may keep
              data the law requires us to retain, and will tell you if so.
            </li>
          </ol>
          <p>
            Deleting data from our systems does not delete messages stored on your own device or by Meta. You can manage those in your
            WhatsApp, Facebook or Instagram settings.
          </p>
          <p>We respond to all rights requests within 30 days, free of charge.</p>

          <h2>7. Children, changes and contact</h2>
          <p>
            <strong>Children.</strong> Our messaging services are not meant for children under 18 without a parent or guardian&apos;s
            involvement. If you believe a child has sent us personal data without consent, contact us and we will delete it.
          </p>
          <p>
            <strong>Changes to this policy.</strong> We may update this policy when our services or the law change. We will post the new
            version on this page with its effective date, and tell you directly about significant changes.
          </p>
          <p id="contact">
            <strong>Contact us.</strong>
          </p>
          <ul>
            <li>
              Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              WhatsApp: <a href={WHATSAPP_HREF}>{WHATSAPP}</a>
            </li>
            <li>Post: Smartcore Infosys Ltd, {ADDRESS}.</li>
          </ul>
          <p>
            <strong>Complaints.</strong> If you are not satisfied with how we handle your data, you can complain to the{" "}
            <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer">
              Nigeria Data Protection Commission
            </a>
            .
          </p>
        </article>
      </main>

      <Footer />
    </>
  );
}
