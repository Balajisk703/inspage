import React from "react";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2 sm:space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
      <div className="space-y-3 pl-2 sm:pl-5 text-slate-700">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-xl sm:p-10">
        <h1 className="mb-8 text-center text-3xl font-black text-slate-900 sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm sm:text-base">
          <p className="text-slate-700">
            Welcome to InstaXbot (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). This Privacy
            Policy explains how your personal information is collected, used, and disclosed when
            you visit our website https://instaxbot.com or use our services.
          </p>

          <Section title="1. Information We Collect">
            <p>We collect several types of information from and about users of our website, including:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Personal Identification Information such as your name, username, email address, and phone number.</li>
              <li>Non-Personal Information such as your IP address, browser type, and browsing patterns.</li>
              <li>Payment Information such as card details or UPI details when you make purchases.</li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We may use the information we collect for the following purposes:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>To provide, operate, and maintain our services.</li>
              <li>To process transactions and manage your orders.</li>
              <li>To communicate with you and respond to your inquiries.</li>
              <li>To personalize your experience on our website.</li>
              <li>To analyze usage trends and improve our website and services.</li>
              <li>To prevent fraud, ensure security, and enforce legal terms.</li>
            </ul>
          </Section>

          <Section title="3. Sharing Your Information">
            <p>We do not share your personal information with third parties except:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Service Providers who help us operate our services, including payment and hosting providers.</li>
              <li>Legal Compliance where disclosure is required by law or valid legal process.</li>
            </ul>
          </Section>

          <Section title="4. Cookies and Tracking Technologies">
            <p>
              We use cookies and similar tracking technologies to collect information about your
              activity on our website. This helps us improve your browsing experience and tailor our services.
            </p>
          </Section>

          <Section title="5. Data Security">
            <p>
              We use appropriate technical and organizational measures to protect your personal
              information from unauthorized access, alteration, disclosure, or destruction.
            </p>
            <p>
              However, no internet transmission or storage system is completely secure, and we
              cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the following rights regarding your personal information:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Access and Correction of the personal data we hold about you.</li>
              <li>Data Deletion, subject to legal or contractual retention obligations.</li>
            </ul>
          </Section>

          <Section title="7. Third-Party Links">
            <p>
              Our website may contain links to third-party websites. We are not responsible for
              the privacy practices or content of those websites.
            </p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>
              Our services are not intended for children under 13, and we do not knowingly collect
              personal information from children.
            </p>
          </Section>

          <Section title="9. Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices or legal obligations.
            </p>
          </Section>

          <Section title="10. Contact Us">
            <p>If you have any questions about this Privacy Policy or our data practices, please contact us at:</p>
            <address className="not-italic text-sm sm:text-base">
              <strong>InstaXbot</strong>
              <br />
              #9, Vijaya Nagar, Wahab Nagar, Reddypalayam Road,
              <br />
              Srinivasapuram Post, Thanjavur - Tamil Nadu - 613008.
              <br />
              Email: <a href="mailto:admin@techvaseegrah.com" className="text-blue-600 hover:underline">admin@techvaseegrah.com</a>
              <br />
              Phone: +91 8524089733
            </address>
          </Section>
        </div>
      </div>
    </div>
  );
}
