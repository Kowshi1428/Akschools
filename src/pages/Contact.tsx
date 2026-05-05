import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useSiteContent } from "@/context/SiteContentContext";

const createId = () =>
  `contact-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const Contact = () => {
  const { addContactMessage } = useSiteContent();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    addContactMessage({
      id: createId(),
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    });

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading text-gradient text-center mb-6">Contact Us</h1>
            <p className="text-center text-muted-foreground max-w-xl mx-auto mb-12">We'd love to hear from you!</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Address", value: "123 School Lane, Education City, India" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { icon: Mail, label: "Email", value: "info@akkidsschool.in" },
                { icon: Clock, label: "Hours", value: "Mon - Sat: 8:00 AM - 4:00 PM" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center shrink-0">
                    <c.icon size={20} className="text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-heading text-foreground">{c.label}</p>
                    <p className="text-sm text-muted-foreground">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              {submitted ? (
                <div className="text-center py-12">
                  <p className="font-heading text-2xl text-primary mb-2">Thank You!</p>
                  <p className="text-muted-foreground">
                    We'll get back to you soon. Your message is now saved in the admin portal.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground">Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, name: event.target.value }))
                      }
                      className="w-full mt-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground">Email</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, email: event.target.value }))
                      }
                      className="w-full mt-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, message: event.target.value }))
                      }
                      className="w-full mt-1 px-4 py-2 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none resize-none"
                    />
                  </div>
                  <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
