import { Link } from "react-router";

const YELLOW = "#ffe95a";

export function TermsPage() {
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
              Terms of Service
            </h1>
            <p className="text-muted-foreground text-sm">
              Last updated: June 5, 2026
            </p>
          </div>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground">
            <section>
              <h2 className="font-display font-bold text-xl mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These Terms of Service ("Terms") constitute a legally binding agreement between you ("Client," "you," or "your") and WeThink ("we," "us," or "our") regarding your use of our website wethink.co.in and our landing page design services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By accessing our website or engaging our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with these Terms, you must not use our services. These Terms are governed by the Indian Contract Act, 1872, and other applicable laws of India.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">2. Services Offered</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                WeThink provides high-conversion landing page design and development services with a 24-hour delivery guarantee. Our services include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Landing page design and development</li>
                <li>Conversion strategy and optimization</li>
                <li>Mobile-first responsive design</li>
                <li>Analytics integration (GA4, Meta Pixel, Hotjar, etc.)</li>
                <li>Brand-aligned design consultation</li>
                <li>Figma source files delivery</li>
                <li>Deployment-ready code compatible with multiple platforms</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                The standard package is priced at ₹9,999 (promotional pricing; regular price ₹29,999) and includes the deliverables specified at the time of order confirmation.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">3. Order Process and Acceptance</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.1 Placing an Order</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Orders can be placed through WhatsApp (+91 9853545441), email (hello@wethink.in), or our website contact forms. By placing an order, you warrant that you are legally capable of entering into binding contracts under Indian law.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.2 Order Confirmation</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Once we receive your order and brief, we will send you an order confirmation. This confirmation constitutes our acceptance of your order and forms a binding contract between you and WeThink.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.3 Project Brief</h3>
              <p className="text-muted-foreground leading-relaxed">
                You agree to provide all necessary information, materials, and approvals required for us to complete the project. Delays in providing required information may affect the delivery timeline.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">4. Payment Terms</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.1 Pricing</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes as required under Indian law, including Goods and Services Tax (GST) at the prevailing rate.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.2 Payment Method</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Payment must be made in full before project commencement through our accepted payment methods (UPI, bank transfer, online payment gateways, or other methods as communicated). We reserve the right to modify accepted payment methods at any time.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.3 Payment Schedule</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For the standard ₹9,999 package, full payment is required upfront. For custom projects exceeding ₹50,000, we may offer a payment schedule of 50% upfront and 50% upon delivery.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.4 GST and Invoicing</h3>
              <p className="text-muted-foreground leading-relaxed">
                A GST-compliant invoice will be provided for all transactions. It is your responsibility to provide accurate billing information, including GSTIN if applicable.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">5. Delivery Timeline</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>5.1 24-Hour Guarantee</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We guarantee delivery of your landing page within 24 hours (one business day) from the time of brief approval and payment confirmation. Business days are Monday to Friday, excluding Indian national holidays.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>5.2 Delivery Guarantee Terms</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                If we fail to deliver within the guaranteed 24-hour timeframe due to our fault, your next landing page order will be provided free of charge. This guarantee is void if:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Delays are caused by late or incomplete information from the client</li>
                <li>The project scope changes after brief approval</li>
                <li>Force majeure events (natural disasters, government actions, server failures beyond our control)</li>
                <li>The client requests deadline extensions</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>5.3 Delivery Method</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deliverables will be provided via secure file sharing (Google Drive, Dropbox, or similar) or direct platform deployment, as agreed upon during the project brief.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">6. Revisions and Modifications</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>6.1 Included Revisions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Each project includes two (2) rounds of revisions at no additional cost. Revisions must be requested within 7 days of initial delivery and should be based on the original project brief.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>6.2 Additional Revisions</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Additional revision rounds beyond the included two are available at ₹2,999 per round. Scope changes or new feature requests will be quoted separately.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>6.3 Revision Turnaround</h3>
              <p className="text-muted-foreground leading-relaxed">
                Revisions will be completed within 12-24 hours of receiving your feedback, depending on the complexity of changes requested.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">7. Intellectual Property Rights</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>7.1 Client Ownership</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Upon full payment, you will own all rights, title, and interest in the final deliverables, including design files, source code, and assets created specifically for your project. This transfer of ownership is governed by the Indian Copyright Act, 1957.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>7.2 Portfolio Rights</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We reserve the right to showcase the completed project in our portfolio, case studies, and marketing materials unless you explicitly request confidentiality in writing.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>7.3 Third-Party Assets</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Some projects may incorporate third-party assets (fonts, stock images, icons) that are subject to their own licenses. We will ensure all assets used are properly licensed, but you are responsible for maintaining those licenses.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>7.4 Pre-Payment Rights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Until full payment is received, WeThink retains all intellectual property rights in the work product.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">8. Client Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                You agree to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate, complete, and timely information required for the project</li>
                <li>Respond to our communications within 48 hours to avoid project delays</li>
                <li>Provide necessary access to platforms, accounts, or resources as needed</li>
                <li>Review deliverables promptly and provide clear, consolidated feedback</li>
                <li>Ensure you have the right to use any materials you provide (logos, images, content)</li>
                <li>Not use our services for any illegal, unethical, or prohibited purposes</li>
                <li>Comply with all applicable laws and regulations in your use of the deliverables</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">9. Prohibited Uses</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                You may not use our services to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Promote illegal activities, violence, discrimination, or hate speech</li>
                <li>Violate intellectual property rights or other proprietary rights</li>
                <li>Distribute malware, viruses, or harmful software</li>
                <li>Engage in fraudulent, deceptive, or misleading practices</li>
                <li>Create content that violates Indian laws, including but not limited to IT Act, 2000</li>
                <li>Promote adult content, gambling, or other age-restricted services without proper disclaimers</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We reserve the right to refuse service or terminate any project if we determine it violates these prohibited uses.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">10. Warranties and Disclaimers</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>10.1 Our Warranties</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We warrant that our services will be performed with reasonable skill and care in accordance with industry standards. We warrant that the work will be our original creation or properly licensed.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>10.2 Disclaimer of Warranties</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Except as expressly stated, our services are provided "as is" without warranties of any kind, either express or implied. We do not warrant that:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>The services will meet all your requirements or expectations</li>
                <li>The landing page will achieve specific conversion rates or business results</li>
                <li>The services will be uninterrupted, timely, secure, or error-free</li>
                <li>The results obtained from using the services will be accurate or reliable</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>10.3 Performance Disclaimer</h3>
              <p className="text-muted-foreground leading-relaxed">
                While we design for conversion, we do not guarantee specific business results, conversion rates, or revenue outcomes. Success depends on many factors beyond design, including your product, pricing, marketing, and market conditions.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">11. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To the maximum extent permitted by Indian law, WeThink's total liability for any claims arising from or related to our services shall not exceed the amount paid by you for the specific service giving rise to the claim.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Loss of profits, revenue, or business opportunities</li>
                <li>Loss of data or information</li>
                <li>Business interruption</li>
                <li>Loss of reputation or goodwill</li>
                <li>Cost of substitute services</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                This limitation applies even if we have been advised of the possibility of such damages and regardless of the legal theory (contract, tort, negligence, or otherwise).
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">12. Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to indemnify, defend, and hold harmless WeThink, its owners, employees, and contractors from any claims, damages, losses, liabilities, and expenses (including reasonable attorney's fees) arising from: (a) your use of our services; (b) your violation of these Terms; (c) your violation of any rights of another party; (d) any content or materials you provide; or (e) your use of the deliverables in violation of law.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">13. Confidentiality</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Both parties agree to maintain confidentiality of any proprietary or confidential information shared during the course of the project. This obligation continues for a period of 2 years after project completion.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Confidential information does not include information that: (a) is publicly available; (b) was known prior to disclosure; (c) is independently developed; or (d) is required to be disclosed by law.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">14. Termination</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>14.1 Termination by Client</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You may cancel your project before work commences for a full refund minus payment processing fees. Once work has begun, cancellations are subject to our Refund Policy.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>14.2 Termination by WeThink</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We reserve the right to refuse or cancel any order, or terminate our relationship with you, if:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You violate these Terms or engage in prohibited uses</li>
                <li>You provide false or misleading information</li>
                <li>Payment fraud or chargebacks are detected</li>
                <li>You engage in abusive or harassing behavior toward our team</li>
                <li>The project violates Indian law or our ethical standards</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>14.3 Effect of Termination</h3>
              <p className="text-muted-foreground leading-relaxed">
                Upon termination, we will deliver completed work proportional to the payment received. Any unpaid amounts become immediately due.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">15. Dispute Resolution</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>15.1 Negotiation</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In the event of any dispute, the parties agree to first attempt to resolve the matter through good-faith negotiation.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>15.2 Mediation and Arbitration</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If negotiation fails, disputes shall be resolved through arbitration in accordance with the Arbitration and Conciliation Act, 1996. The arbitration shall be conducted in English, and the seat of arbitration shall be in India.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>15.3 Governing Law and Jurisdiction</h3>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Subject to arbitration provisions, the courts of India shall have exclusive jurisdiction over any disputes.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">16. Modifications to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective upon posting to our website with an updated "Last updated" date. Your continued use of our services after changes are posted constitutes acceptance of the modified Terms. Material changes will be notified via email where possible.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">17. Severability</h2>
              <p className="text-muted-foreground leading-relaxed">
                If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect. The invalid provision shall be replaced with a valid provision that most closely reflects the original intent.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">18. Force Majeure</h2>
              <p className="text-muted-foreground leading-relaxed">
                Neither party shall be liable for failure to perform obligations due to causes beyond reasonable control, including but not limited to acts of God, war, terrorism, riots, pandemic, government actions, internet failures, or power outages. The affected party must notify the other party promptly and make reasonable efforts to resume performance.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">19. Entire Agreement</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms, together with our Privacy Policy and Refund Policy, constitute the entire agreement between you and WeThink regarding our services and supersede all prior agreements, understandings, and communications, whether written or oral.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">20. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For questions about these Terms of Service, please contact us:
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
                By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service. These Terms are governed by Indian law, including but not limited to the Indian Contract Act, 1872, the Copyright Act, 1957, the Information Technology Act, 2000, and the Arbitration and Conciliation Act, 1996.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
