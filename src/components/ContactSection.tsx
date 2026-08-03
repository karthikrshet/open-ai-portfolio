"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { profile } from "@/data/profile";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    setSending(true);
    setError("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            access_key:
              process.env.NEXT_PUBLIC_WEB3FORMS_KEY,

            name: form.name,
            email: form.email,
            subject: `Portfolio Inquiry from ${form.name}`,
            message: form.message,
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setSent(true);

        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setError("Failed to send message.");
      }
    } catch {
      setError("Network error. Please try again.");
    }

    setSending(false);
  }

  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="container-page">
        <p className="pill mb-4 w-fit">Get in Touch</p>

        <h2 className="section-heading mb-2">
          Let's build something.
        </h2>

        <p className="mb-10 max-w-2xl text-slate-400">
          Open to Software Engineering, AI Engineering,
          Full Stack Development, AI Building,
          Freelance Projects, and Startup Opportunities.
        </p>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="card-surface flex items-center gap-3 rounded-xl p-4 hover:border-cyanAccent-500/40"
            >
              <Mail
                size={18}
                className="text-cyanAccent-400"
              />
              {profile.email}
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface flex items-center gap-3 rounded-xl p-4 hover:border-cyanAccent-500/40"
            >
              <Linkedin
                size={18}
                className="text-cyanAccent-400"
              />
              LinkedIn Profile
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface flex items-center gap-3 rounded-xl p-4 hover:border-cyanAccent-500/40"
            >
              <Github
                size={18}
                className="text-cyanAccent-400"
              />
              GitHub Profile
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={submit}
            className="card-surface space-y-4 rounded-2xl p-6"
          >
            {sent && (
              <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400">
                ✅ Message sent successfully. I'll get
                back to you soon.
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                ❌ {error}
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs text-slate-500">
                Name
              </label>

              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-base-700 bg-base-950 px-3 py-2 text-sm text-white outline-none focus:border-cyanAccent-500/60"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-500">
                Email
              </label>

              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-base-700 bg-base-950 px-3 py-2 text-sm text-white outline-none focus:border-cyanAccent-500/60"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs text-slate-500">
                Message
              </label>

              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-base-700 bg-base-950 px-3 py-2 text-sm text-white outline-none focus:border-cyanAccent-500/60"
                placeholder="Tell me about your project, role, or opportunity..."
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-electric-600 py-2.5 text-sm font-semibold text-white hover:bg-electric-500 disabled:opacity-50"
            >
              {sending ? (
                <>Sending...</>
              ) : (
                <>
                  Send Message
                  <Send size={15} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}