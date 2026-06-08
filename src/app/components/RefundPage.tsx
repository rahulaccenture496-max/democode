import { Link } from "react-router";

const YELLOW = "#ffe95a";

export function RefundPage() {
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
              Refund & Cancellation Policy
            </h1>
            <p className="text-muted-foreground text-sm">
              Last updated: June 5, 2026
            </p>
          </div>

          <div className="prose prose-sm max-w-none space-y-8 text-foreground">
            <section>
              <h2 className="font-display font-bold text-xl mb-4">1. Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                At WeThink, we are committed to delivering high-quality landing page design services and ensuring customer satisfaction. This Refund and Cancellation Policy outlines the terms under which refunds and cancellations are processed, in compliance with the Consumer Protection Act, 2019, and other applicable Indian laws.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                By engaging our services, you acknowledge and agree to this policy. Please read it carefully before making a payment. If you have any questions, contact us at hello@wethink.in or WhatsApp +91 9853545441.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">2. Cancellation Policy</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>2.1 Pre-Work Commencement Cancellation</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you wish to cancel your order <strong>before work has commenced</strong> (i.e., before we begin design and development), you are entitled to a full refund of the project fee, minus payment gateway processing fees (typically 2-3%).
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-4 my-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Example:</strong> If you paid ₹9,999 and cancel before work starts, you will receive approximately ₹9,700 after deducting payment processing fees.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To request a pre-work cancellation, contact us within 24 hours of payment via email or WhatsApp. Work is considered "commenced" once we begin the design phase following brief approval.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>2.2 Post-Work Commencement Cancellation</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you cancel your order <strong>after work has commenced</strong>, refunds will be processed on a prorated basis:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li><strong>0-25% of project completed:</strong> 75% refund of the project fee</li>
                <li><strong>26-50% of project completed:</strong> 50% refund of the project fee</li>
                <li><strong>51-75% of project completed:</strong> 25% refund of the project fee</li>
                <li><strong>76-100% of project completed:</strong> No refund (work substantially completed)</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mb-4">
                "Project completion" is determined by WeThink based on milestones such as design approval, development progress, and deliverable preparation. We will provide a transparent breakdown of work completed upon request.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>2.3 Cancellation by WeThink</h3>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to cancel any project if it violates our Terms of Service, involves prohibited content, or if you fail to provide necessary information within 14 days of order confirmation. In such cases, you will receive a full refund minus work completed (if any) and payment processing fees.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">3. Refund Policy</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.1 Eligibility for Refunds</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                You may be eligible for a refund in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Pre-work commencement cancellation (as per Section 2.1)</li>
                <li>Post-work commencement cancellation (as per Section 2.2)</li>
                <li>We fail to deliver within the 24-hour guarantee due to our fault (see Section 3.3)</li>
                <li>The delivered work is materially different from the agreed brief and cannot be corrected</li>
                <li>Technical issues on our end prevent project delivery</li>
                <li>Duplicate or erroneous payment charges</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.2 Non-Refundable Situations</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Refunds will <strong>not</strong> be provided in the following cases:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You are unsatisfied with subjective design elements (color, font, layout) that were created according to the approved brief</li>
                <li>You change your mind about the project after delivery</li>
                <li>Delays caused by your late responses or failure to provide required information</li>
                <li>You request features or changes outside the original project scope</li>
                <li>Third-party service failures (hosting, domain, payment platforms) beyond our control</li>
                <li>You fail to respond to revision requests within 14 days of delivery</li>
                <li>After you have downloaded, used, or published the deliverables</li>
                <li>Intellectual property has been transferred to you upon full payment</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.3 24-Hour Delivery Guarantee Refund</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We guarantee delivery of your landing page within 24 hours (one business day) of brief approval and payment confirmation. If we fail to meet this deadline <strong>due to our fault</strong>, instead of a monetary refund, you will receive:
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-4 my-4">
                <p className="text-sm font-bold mb-2">Delivery Guarantee Compensation:</p>
                <p className="text-sm text-muted-foreground">
                  Your next landing page project (valued up to ₹9,999) will be delivered <strong>free of charge</strong>. This applies only if the delay was caused by WeThink and not by late client feedback, scope changes, or force majeure events.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To claim this guarantee, you must notify us within 48 hours of the missed deadline. The free project must be claimed within 6 months of the original order.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>Note:</strong> This guarantee does not apply to custom projects exceeding ₹50,000 or projects with extended timelines agreed upon in writing.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>3.4 Partial Refunds</h3>
              <p className="text-muted-foreground leading-relaxed">
                In some cases, we may offer partial refunds at our discretion. For example, if minor deliverables are missing or if there are correctable issues that you choose not to have revised. Partial refund amounts will be determined on a case-by-case basis.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">4. Refund Request Process</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.1 How to Request a Refund</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                To request a refund, you must:
              </p>
              <ol className="list-decimal pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Contact us via email at hello@wethink.in or WhatsApp at +91 9853545441</li>
                <li>Provide your order number, payment receipt, and reason for the refund request</li>
                <li>Include any supporting documentation (screenshots, correspondence, etc.)</li>
                <li>Submit your request within 14 days of project delivery or the refund eligibility event</li>
              </ol>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.2 Refund Review Timeline</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Once we receive your refund request, we will:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Acknowledge receipt within 24-48 hours</li>
                <li>Review your request and respond with a decision within 5-7 business days</li>
                <li>If approved, process the refund within 7-10 business days</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>4.3 Refund Method</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Approved refunds will be processed using the original payment method:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>UPI/Bank Transfer:</strong> 3-5 business days</li>
                <li><strong>Credit/Debit Card:</strong> 5-10 business days (depending on your bank)</li>
                <li><strong>Online Payment Gateway:</strong> 7-14 business days</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Please note that actual credit to your account depends on your bank or payment provider's processing time, which is beyond our control.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">5. Revision Policy (Alternative to Refunds)</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Before requesting a refund due to dissatisfaction with deliverables, we encourage you to utilize the included revision rounds. Each project includes <strong>two (2) free revision rounds</strong> to ensure the final product meets your expectations.
              </p>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>5.1 Revision Scope</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Revisions can include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Adjustments to layout, color scheme, or typography</li>
                <li>Content refinements and copy improvements</li>
                <li>Button placement, call-to-action optimization</li>
                <li>Mobile responsiveness fixes</li>
                <li>Minor feature additions within the original scope</li>
              </ul>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>5.2 Revision Limitations</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Revisions do not include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Complete redesigns or starting from scratch</li>
                <li>Major scope changes or new features beyond the brief</li>
                <li>Changes to third-party integrations requiring additional development</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                If your requested changes exceed the revision scope, we will provide a quote for the additional work. You may choose to proceed with paid modifications or request a partial refund if the deliverable does not match the original brief.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">6. Chargebacks and Payment Disputes</h2>
              
              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>6.1 Chargeback Policy</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you initiate a chargeback or payment dispute with your bank or payment provider <strong>without first contacting us</strong> to resolve the issue, we reserve the right to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Suspend all services and withhold all deliverables</li>
                <li>Revoke intellectual property rights and access to files</li>
                <li>Pursue legal action to recover damages and fees</li>
                <li>Ban you from future use of our services</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Chargebacks incur substantial fees and administrative costs. We strongly encourage you to contact us directly to resolve any billing issues before filing a chargeback.
              </p>

              <h3 className="font-bold text-base mb-3 mt-6" style={{ color: YELLOW }}>6.2 Valid Chargeback Situations</h3>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Chargebacks are only appropriate in cases of:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Unauthorized or fraudulent charges</li>
                <li>Duplicate charges that we have not corrected</li>
                <li>We have completely failed to deliver any work after repeated attempts to contact us</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                In all other cases, please follow our standard refund request process outlined in Section 4.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">7. Custom Projects and Extended Timelines</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For custom projects exceeding ₹50,000 or projects with timelines longer than 24 hours (by mutual agreement), special refund and cancellation terms may apply:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Cancellation terms will be outlined in a separate agreement or proposal</li>
                <li>Milestone-based payment schedules may have different refund structures</li>
                <li>The 24-hour delivery guarantee does not apply to custom extended-timeline projects</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                These terms will be communicated in writing before project commencement and take precedence over this general policy for that specific project.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">8. Consumer Rights Under Indian Law</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This Refund and Cancellation Policy is designed to comply with the Consumer Protection Act, 2019, and related regulations. As a consumer in India, you have the right to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Receive clear information about goods and services before purchase</li>
                <li>Be protected against unfair trade practices</li>
                <li>Seek redressal for deficiency in services</li>
                <li>File a complaint with the Consumer Disputes Redressal Commission if you believe your rights have been violated</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Nothing in this policy limits your statutory rights under Indian consumer protection laws.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">9. Exceptional Circumstances and Force Majeure</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In the event of force majeure circumstances (natural disasters, pandemics, war, government restrictions, internet infrastructure failures, etc.) that prevent us from delivering services:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>We will notify you as soon as reasonably possible</li>
                <li>We will offer to reschedule delivery or provide a full refund at your choice</li>
                <li>The 24-hour delivery guarantee is suspended during force majeure events</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Similarly, if you are affected by force majeure and cannot proceed with the project, we will work with you to find a reasonable solution, which may include postponement or prorated refunds.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">10. Refund Policy for Add-On Services</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Additional services purchased separately (extra revision rounds, deployment assistance, ongoing maintenance, etc.) are subject to the following refund terms:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Extra Revisions (₹2,999/round):</strong> Refundable before work on that revision round begins</li>
                <li><strong>Deployment Services:</strong> Refundable before deployment process starts</li>
                <li><strong>Ongoing Maintenance:</strong> Refundable on a prorated monthly basis with 7 days' notice</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">11. Amendments to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify this Refund and Cancellation Policy at any time. Changes will be effective upon posting to our website with an updated "Last updated" date. Your order is governed by the version of this policy in effect at the time of payment. Material changes will be communicated via email where possible.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl mb-4">12. Contact for Refund Requests</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For all refund and cancellation requests, please contact us:
              </p>
              <div className="bg-muted/50 border border-border rounded-lg p-6">
                <p className="font-bold mb-2">WeThink - Refund Department</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  <strong>Email:</strong> hello@wethink.in (Subject: "Refund Request - [Order Number]")<br />
                  <strong>WhatsApp:</strong> +91 9853545441<br />
                  <strong>Response Time:</strong> Within 24-48 hours
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-4">
                  Please include your order number, payment receipt, and detailed reason for the refund request. We are committed to resolving all refund inquiries fairly and promptly.
                </p>
              </div>
            </section>

            <section className="bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-lg p-6 mt-8">
              <h3 className="font-bold text-base mb-3" style={{ color: YELLOW }}>Summary: When You Can Get a Refund</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex gap-3">
                  <span className="text-green-500 shrink-0">✓</span>
                  <p><strong>Full Refund:</strong> Cancel before work starts (minus payment fees)</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-500 shrink-0">✓</span>
                  <p><strong>Prorated Refund:</strong> Cancel after work starts (based on % completed)</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-500 shrink-0">✓</span>
                  <p><strong>Free Next Project:</strong> We miss 24-hour deadline (our fault)</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-500 shrink-0">✓</span>
                  <p><strong>Full/Partial Refund:</strong> Material delivery failure that can't be fixed</p>
                </div>
                <div className="flex gap-3 mt-4 pt-4 border-t border-yellow-200 dark:border-yellow-900">
                  <span className="text-red-500 shrink-0">✗</span>
                  <p><strong>No Refund:</strong> Subjective dissatisfaction, after using deliverables, client-caused delays</p>
                </div>
              </div>
            </section>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                This Refund and Cancellation Policy is governed by Indian law, including the Consumer Protection Act, 2019, the Indian Contract Act, 1872, and the Information Technology Act, 2000. We are committed to fair and transparent refund practices that protect both our clients and our business. If you have any questions, please don't hesitate to contact us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
