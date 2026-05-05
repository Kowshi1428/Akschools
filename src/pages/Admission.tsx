import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSiteContent } from "@/context/SiteContentContext";

const createId = () =>
  `admission-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const Admission = () => {
  const { addAdmissionEnquiry } = useSiteContent();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    applyingClass: "",
    academicYear: "",
    notes: "",
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    addAdmissionEnquiry({
      id: createId(),
      studentName: form.studentName.trim(),
      parentName: form.parentName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      applyingClass: form.applyingClass.trim(),
      academicYear: form.academicYear.trim(),
      notes: form.notes.trim(),
      submittedAt: new Date().toISOString(),
    });

    setSubmitted(true);
    setForm({
      studentName: "",
      parentName: "",
      email: "",
      phone: "",
      applyingClass: "",
      academicYear: "",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="section-padding">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-4xl"
          >
            <div className="rounded-[2rem] border border-border bg-card p-8 shadow-sm md:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Admissions
              </p>
              <h1 className="mt-4 text-4xl font-heading text-foreground md:text-5xl">
                Apply for Admission
              </h1>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Start your child&apos;s admission journey with AK Kids School. Parents
                can contact the office after submitting the form details below.
              </p>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl bg-muted/50 p-6">
                  <h2 className="text-xl font-heading text-foreground">
                    Admission Process
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    1. Fill in the enquiry details.
                    <br />
                    2. Visit the school with required documents.
                    <br />
                    3. Complete interaction and fee formalities.
                  </p>
                </div>

                <div className="rounded-2xl bg-muted/50 p-6">
                  <h2 className="text-xl font-heading text-foreground">
                    Required Documents
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    Birth certificate, passport-size photos, address proof, and the
                    previous school record if applicable.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="mt-10 rounded-2xl bg-secondary/10 p-8 text-center">
                  <h2 className="text-2xl font-heading text-foreground">
                    Admission Enquiry Submitted
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    Your application details were submitted successfully and saved
                    in the admin portal. Our team will contact you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-full gradient-primary px-8 py-3 font-bold text-primary-foreground"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 grid gap-4 md:grid-cols-2">
                  <input
                    required
                    value={form.studentName}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        studentName: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Student name"
                  />
                  <input
                    required
                    value={form.parentName}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        parentName: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Parent name"
                  />
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Email address"
                  />
                  <input
                    required
                    value={form.phone}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        phone: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Phone number"
                  />
                  <input
                    required
                    value={form.applyingClass}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        applyingClass: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Applying for class"
                  />
                  <input
                    required
                    value={form.academicYear}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        academicYear: event.target.value,
                      }))
                    }
                    className="rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Academic year"
                  />
                  <textarea
                    value={form.notes}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        notes: event.target.value,
                      }))
                    }
                    className="min-h-32 rounded-lg border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring md:col-span-2"
                    placeholder="Additional notes"
                  />
                  <button
                    type="submit"
                    className="rounded-full gradient-primary px-8 py-3 font-bold text-primary-foreground md:col-span-2 md:w-fit"
                  >
                    Submit Admission Enquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Admission;
