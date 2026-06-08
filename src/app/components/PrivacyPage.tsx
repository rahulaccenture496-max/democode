import { Link } from "react-router";

const YELLOW = "#ffe95a";

export function PrivacyPage() {
  return (
    <main className="pt-16">
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-5">
          <div className="mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              ← Back to Home
            </Link>
            <h1 className="font-display font-black tracking-tighter uppercase leading-none text-[clamp(2rem,5vw,3.5rem)] mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-sm">
              Last updated: June 5, 2026
            </p>
          </div>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground">
            <section>
              <h2 className="font-display font-bold text-xl mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                WeThink ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website wethink.co.in and use our services. This policy is designed to comply with the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using our services, you agree to the collection and use of information in accordance with this Privacy Policy. If you do not agree with our policies and practices, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">2. Information We Collect</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>2.1 Personal Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Contact us via WhatsApp, email, or contact forms</li>
                <li>Request our services or make a payment</li>
                <li>Subscribe to our newsletter or updates</li>
                <li>Participate in surveys or provide feedback</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This information may include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Name and contact details (email address, phone number)</li>
                <li>Business information (company name, website, industry)</li>
                <li>Payment information (billing address, transaction details)</li>
                <li>Project requirements and communication history</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>2.2 Automatically Collected Information</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                When you visit our website, we automatically collect certain information, including:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Device information (IP address, browser type, operating system)</li>
                <li>Usage data (pages visited, time spent, referral sources)</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Analytics data to improve our services</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">3. How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We use the collected information for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>To provide, operate, and maintain our landing page design services</li>
                <li>To process your orders and manage payments</li>
                <li>To communicate with you about projects, updates, and customer support</li>
                <li>To send you promotional materials and marketing communications (with your consent)</li>
                <li>To improve our website, services, and user experience</li>
                <li>To analyze usage patterns and conduct research</li>
                <li>To detect, prevent, and address technical issues or fraudulent activities</li>
                <li>To comply with legal obligations under Indian law</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">4. Information Sharing and Disclosure</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
              </p>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.1 Service Providers</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may share your information with trusted third-party service providers who assist us in operating our website, conducting our business, or servicing you (e.g., payment processors, hosting providers, analytics services). These parties are obligated to keep your information confidential.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.2 Legal Requirements</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may disclose your information if required to do so by law or in response to valid requests by public authorities (e.g., court orders, government agencies, law enforcement).
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.3 Business Transfers</h3>
              <p className="text-muted-foreground leading-relaxed">
                In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">5. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We implement reasonable security practices and procedures as required under the IT Act, 2000, and IT Rules, 2011, to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Encryption of sensitive data during transmission (SSL/TLS)</li>
                <li>Secure storage systems with access controls</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Employee training on data protection practices</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">6. Your Rights Under Indian Law</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Under the Information Technology Act, 2000, and related rules, you have the following rights:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Right to Access:</strong> You may request a copy of the personal information we hold about you</li>
                <li><strong>Right to Correction:</strong> You may request correction of any inaccurate or incomplete information</li>
                <li><strong>Right to Withdrawal:</strong> You may withdraw consent for processing your information (subject to contractual obligations)</li>
                <li><strong>Right to Review:</strong> You may review and update your information at any time</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                To exercise these rights, please contact us at hello@wethink.in or via WhatsApp at +91 9853545441.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">7. Cookies and Tracking Technologies</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Types of cookies we use include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mt-3">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Marketing Cookies:</strong> Used to track visitors across websites for advertising purposes (with your consent)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">8. Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it in accordance with our data retention policies and applicable Indian laws.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">9. Third-Party Links</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to third-party websites or services that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">10. Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we can take necessary action.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">11. International Data Transfers</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those in your jurisdiction. We ensure that adequate safeguards are in place for such transfers as required under Indian law.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">12. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">13. Grievance Officer</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                In accordance with the Information Technology Act, 2000, and the rules made thereunder, we have appointed a Grievance Officer to address your concerns regarding data protection and privacy.
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-6 mt-4">
                <p className="font-bold mb-2">Grievance Officer Details:</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong>Name:</strong> Robin (Grievance Officer)<br />
                  <strong>Email:</strong> hello@wethink.in<br />
                  <strong>WhatsApp:</strong> +91 9853545441<br />
                  <strong>Response Time:</strong> Within 48 hours of receiving your complaint
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">14. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-6">
                <p className="font-bold mb-2">WeThink</p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <strong>Website:</strong> wethink.co.in<br />
                  <strong>Email:</strong> hello@wethink.in<br />
                  <strong>WhatsApp:</strong> +91 9853545441
                </p>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                This Privacy Policy is governed by the laws of India, including the Information Technology Act, 2000, and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. Any disputes arising from this Privacy Policy shall be subject to the exclusive jurisdiction of the courts in India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
