import { useState } from "react";
import { X, Send, CheckCircle } from "lucide-react";
import { addLead, useLocalStorageFallback } from "@/lib/firebaseService";

const YELLOW = "#ffe95a";
const DARK = "#080808";

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeadForm({ isOpen, onClose }: LeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Landing Page Design",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create lead object
    const leadData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      service: formData.service,
      message: formData.message,
      date: new Date().toISOString(),
      status: "new" as const,
      source: "Website Form",
    };

    try {
      // Check if using Firebase or localStorage
      const useLocalStorage = useLocalStorageFallback();

      if (useLocalStorage) {
        // Fallback to localStorage
        console.log("Using localStorage fallback");
        const lead = { id: Date.now().toString(), ...leadData };
        const existingLeads = localStorage.getItem("leads");
        const leads = existingLeads ? JSON.parse(existingLeads) : [];
        leads.unshift(lead);
        localStorage.setItem("leads", JSON.stringify(leads));
      } else {
        // Use Firebase
        const result = await addLead(leadData);
        if (!result.success) {
          throw new Error("Failed to save lead");
        }
      }

      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "Landing Page Design",
          message: "",
        });
        setIsSubmitted(false);
        onClose();
      }, 3000);
    } catch (error) {
      console.error("Error submitting lead:", error);
      setIsSubmitting(false);
      alert("Failed to submit. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-5 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border px-6 py-5 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="font-display font-black text-2xl uppercase tracking-tight">Get Started</h2>
            <p className="text-sm text-muted-foreground mt-1">Fill out the form and we'll get back to you within 2 hours</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">

          {isSubmitted ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: YELLOW }}>
                <CheckCircle size={32} style={{ color: DARK }} />
              </div>
              <h3 className="font-display font-black text-2xl mb-2">Thank You!</h3>
              <p className="text-muted-foreground mb-1">Your request has been submitted successfully.</p>
              <p className="text-sm text-muted-foreground">We'll contact you within 2 hours.</p>
            </div>
          ) : (
            <>
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors"
                  />
                </div>
              </div>

              {/* Phone & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block text-sm font-bold mb-2">Service Required *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors">
                  <option value="Landing Page Design">Landing Page Design</option>
                  <option value="Full Website">Full Website</option>
                  <option value="Webflow Development">Webflow Development</option>
                  <option value="Framer Development">Framer Development</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-bold mb-2">Tell us about your project</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe what you're looking for..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-[#ffe95a] transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-lg font-medium text-sm uppercase tracking-wide cursor-pointer transition-all hover:scale-[1.02] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ backgroundColor: YELLOW, color: DARK }}>
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Submit Request
                  </>
                )}
              </button>

              <p className="text-xs text-center text-muted-foreground">
                By submitting this form, you agree to our{" "}
                <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>
              </p>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
