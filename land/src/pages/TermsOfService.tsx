import React from "react";

type TermsSection = {
  id: string;
  title: string;
  content: React.ReactNode;
};

const sections: TermsSection[] = [
  {
    id: "table-of-contents",
    title: "TABLE OF CONTENTS",
    content: (
      <ol className="list-decimal space-y-1 pl-5">
        <li>Acceptance of Terms</li>
        <li>Modifications to Terms</li>
        <li>Use of the Website</li>
        <li>Intellectual Property Rights</li>
        <li>Privacy Policy</li>
        <li>Prohibited Uses</li>
        <li>Limitation of Liability</li>
        <li>Indemnification</li>
        <li>Governing Law</li>
        <li>Dispute Resolution</li>
        <li>Termination</li>
        <li>Contact Us</li>
      </ol>
    ),
  },
  {
    id: "acceptance-of-terms",
    title: "1. ACCEPTANCE OF TERMS",
    content: <p>By accessing and using the Website, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must refrain from using the Website.</p>,
  },
  {
    id: "modifications-to-terms",
    title: "2. MODIFICATIONS TO TERMS",
    content: <p>We reserve the right to modify or replace these Terms at any time. Changes will be posted on this page with an updated date. Continued use of the Website after such changes constitutes acceptance of the new Terms.</p>,
  },
  {
    id: "use-of-the-website",
    title: "3. USE OF THE WEBSITE",
    content: <p>You may use the Website for lawful purposes only. You are responsible for your use of the Website and must ensure that all information provided by you is accurate and up to date.</p>,
  },
  {
    id: "intellectual-property-rights",
    title: "4. INTELLECTUAL PROPERTY RIGHTS",
    content: <p>All content on the Website, including text, graphics, logos, images, and software, is owned by or licensed to TechVaseegrah and is protected by applicable intellectual property laws. You may not copy, modify, or distribute any content without prior written consent.</p>,
  },
  {
    id: "privacy-policy",
    title: "5. PRIVACY POLICY",
    content: <p>Our Privacy Policy governs the collection and use of your information. By using the Website, you consent to the collection and use of your personal information as outlined in our Privacy Policy.</p>,
  },
  {
    id: "prohibited-uses",
    title: "6. PROHIBITED USES",
    content: <p>You agree not to use the Website for any illegal or unauthorized purpose, including violation of intellectual property rights, transmission of harmful content, or interference with the operation of the Website.</p>,
  },
  {
    id: "limitation-of-liability",
    title: "7. LIMITATION OF LIABILITY",
    content: <p>In no event shall TechVaseegrah be liable for any direct, indirect, incidental, or consequential damages arising from your use or inability to use the Website, even if we have been advised of the possibility of such damages.</p>,
  },
  {
    id: "indemnification",
    title: "8. INDEMNIFICATION",
    content: <p>You agree to indemnify and hold harmless TechVaseegrah, its affiliates, employees, and agents from any claims, damages, liabilities, and expenses arising from your use of the Website, violation of these Terms, or infringement of third-party rights.</p>,
  },
  {
    id: "governing-law",
    title: "9. GOVERNING LAW",
    content: <p>These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or related to these Terms will be subject to the exclusive jurisdiction of the courts located in Thanjavur, Tamil Nadu, India.</p>,
  },
  {
    id: "dispute-resolution",
    title: "10. DISPUTE RESOLUTION",
    content: <p>Any disputes under these Terms shall first be attempted to be resolved through informal negotiations. If the dispute is not resolved within a reasonable period, it shall be resolved through arbitration in Thanjavur, Tamil Nadu, India.</p>,
  },
  {
    id: "termination",
    title: "11. TERMINATION",
    content: <p>We may suspend or terminate your access to the Website at our sole discretion, without notice, for any reason, including if we believe you have violated these Terms.</p>,
  },
  {
    id: "contact-us",
    title: "12. CONTACT US",
    content: (
      <address className="not-italic">
        TechVaseegrah
        <br />
        No. 7, Vijayanagar Wahab Nagar, Reddypalayam Road,
        <br />
        Srinivasapuram Post,
        <br />
        Thanjavur, Tamil Nadu 613009
        <br />
        India
        <br />
        Phone: 8524089733
        <br />
        admin@techvaseegrah.com
      </address>
    ),
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-xl sm:p-10">
        <h1 className="mb-4 text-3xl font-black text-slate-900 sm:text-5xl">Terms &amp; Conditions</h1>
        <p className="mb-8 text-sm text-slate-500 sm:text-base">Last updated: December 2, 2024</p>

        <div className="space-y-6 text-sm text-slate-800 sm:text-base">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">AGREEMENT TO OUR LEGAL TERMS</h2>
            <p>
              Welcome to InstaXbot, operated by TechVaseegrah (&quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot;). By accessing or using our website, located at{" "}
              <a href="https://instaxbot.com" className="text-blue-600 hover:underline">
                https://instaxbot.com
              </a>{" "}
              (the &quot;Website&quot;), you agree to comply with these Terms and Conditions
              (&quot;Terms&quot;).
            </p>
            <p>
              These Terms constitute a legally binding agreement between you and TechVaseegrah,
              the owner of the Website. If you do not agree with any part of these Terms, please
              discontinue using the Website immediately.
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {sections.map((section) => (
              <details key={section.id} className="group py-2" open={section.id === "table-of-contents"}>
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-bold text-slate-900 sm:text-lg">
                  <span>{section.title}</span>
                  <span className="text-slate-500 transition-transform group-open:rotate-180">⌄</span>
                </summary>
                <div className="pb-4 text-slate-700">{section.content}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
