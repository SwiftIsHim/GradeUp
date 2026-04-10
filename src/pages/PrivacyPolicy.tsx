const sections = [
  {
    title: "1. Information We Collect",
    content: `We collect information you provide directly and automatically through your use of Grade up:\n\n• Account Information: name, email address, phone number (if registered via phone)\n• Profile Data: exam type, exam board, study preferences, and learning goals\n• Usage Data: diagnostic test results, practice quiz scores, study sessions, time spent learning, flashcards reviewed, and performance metrics\n• Device Information: device type, browser, operating system, and IP address\n• Optional Data: profile photos, study notes, highlighted text, and saved materials`,
  },
  {
    title: "2. How We Use Your Information",
    content: `We use collected data to:\n\n• Provide, maintain, and improve the Grade up service\n• Personalize your learning experience and create adaptive study paths\n• Generate your diagnostics, readiness scores, and progress analytics\n• Send transactional emails (account confirmations, password resets, exam reminders)\n• Send optional study tips, feature updates, and learning notifications (with your consent)\n• Analyze usage patterns to improve our features and teaching effectiveness\n• Comply with legal obligations and protect against fraud or security threats`,
  },
  {
    title: "3. How We Share Your Information",
    content: `We only share data when necessary:\n\n• Service Providers: hosting (AWS), analytics (Mixpanel), payment processing (Stripe), and email delivery (SendGrid)\n• Peer Sharing: when you choose to share flashcards or quiz results with friends via WhatsApp, Facebook, or X\n• Business Transfers: in case of merger, acquisition, or sale of Grade up\n• Legal Requirements: when required by law, court order, or to protect safety and rights\n• With Your Consent: any additional sharing only with your explicit permission\n\nWe never sell your personal data to third parties.`,
  },
  {
    title: "4. Data Retention",
    content: `We retain your data as follows:\n\n• Active Account Data: maintained while your account is active\n• Usage History & Analytics: retained for 24 months to track learning patterns\n• Downloaded Materials: deleted 90 days after account deletion\n• Backups: purged within 30 days of deletion\n• Deleted Accounts: permanently removed after 30 days, except where legally required to retain\n\nYou can request complete data deletion at any time by contacting us.`,
  },
  {
    title: "5. Your Rights",
    content: `Depending on your location, you have the right to:\n\n• Access: request a copy of all data we hold about you\n• Correction: update or fix inaccurate data\n• Deletion: request removal of your data (right to be forgotten)\n• Portability: export your data in a portable format\n• Marketing Opt-out: unsubscribe from study tips and newsletter emails\n• Opt-out of Analytics: disable performance analysis (though some data collection is essential)\n\nTo exercise these rights, email privacy@gradeup.app with your request.`,
  },
  {
    title: "6. Cookies & Tracking",
    content: `Grade up uses cookies and similar technologies:\n\n• Essential Cookies: required for login, study progress, and app functionality\n• Analytics Cookies: track feature usage and study patterns to improve Grade up (Mixpanel and Firebase)\n• No Third-Party Advertising: we do not use marketing cookies or behavioral tracking for ads\n• Local Storage: your study session and preferences are stored locally for offline access\n\nYou can manage cookies in your browser settings or contact us to adjust your privacy preferences.`,
  },
  {
    title: "7. Security",
    content: `We take your data security seriously:\n\n• Encryption: all data in transit uses TLS/HTTPS encryption\n• At Rest: sensitive data (passwords, payment info) encrypted with AES-256\n• Access Controls: only authorized employees access user data\n• Regular Audits: security assessments and penetration testing\n• Password Best Practices: we never store passwords in plain text\n• Vulnerability Reporting: we have a responsible disclosure program\n\nHowever, no security system is 100% secure. If you discover a vulnerability, please email security@gradeup.app.`,
  },
  {
    title: "8. Contact Us",
    content: `If you have questions about this Privacy Policy, your personal data, or wish to exercise your rights:\n\nEmail: privacy@gradeup.app\nMailing Address:\nGrade up\n123 Education Street\nCity, State, Country\n\nResponse Time: We aim to respond to all inquiries within 7-10 business days.\n\nLast Updated: April 2026`,
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="mb-14">
        <h1 className="text-4xl font-bold text-stone-900 tracking-tight mb-3">
          Privacy Policy
        </h1>
        <p className="text-stone-400 text-sm">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        <p className="mt-5 text-stone-500 leading-relaxed">
          This Privacy Policy explains how Grade up ("we", "us", or "our")
          collects, uses, and shares information about you when you use our exam
          preparation services. Your privacy is important to us, and we're
          committed to transparent data practices.
        </p>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-semibold text-stone-900 mb-3">
              {section.title}
            </h2>
            <div className="text-stone-500 leading-relaxed whitespace-pre-line text-sm">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
