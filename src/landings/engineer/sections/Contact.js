import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { Mail, Linkedin, Send, Download } from "react-feather";
import {
  Section,
  SectionHeading,
  Card,
  Button,
} from "../components/primitives";
import { EMAIL, LINKEDIN_URL } from "../seo";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INPUT_CLASSES =
  "w-full rounded-md border border-[#1d2733] bg-[#0a0e13] px-4 py-3 text-sm text-[#e6edf3] placeholder:text-[#5c6873] focus:border-emerald-400/60 focus:outline-none transition-colors";

const LABEL_CLASSES =
  "block font-jmono text-xs uppercase tracking-widest text-[#8b98a5] mb-2";

const INITIAL_FIELDS = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "", // honeypot — must stay empty
};

export default function Contact() {
  const { t, i18n } = useTranslation();
  // Two files live in public/pdfs; serve the one that matches the UI language.
  const resumeHref =
    i18n.language === "es" ? "/pdfs/cv.pdf" : "/pdfs/cvenglish.pdf";
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    // Honeypot tripped — pretend success, never hit the API.
    if (fields.company.trim() !== "") {
      toast.success(t("Engineer.contact.success"));
      setFields(INITIAL_FIELDS);
      return;
    }

    const name = fields.name.trim();
    const email = fields.email.trim();
    const subject = fields.subject.trim();
    const message = fields.message.trim();

    if (!name || !email || !subject || !message || !EMAIL_REGEX.test(email)) {
      toast.error(t("Engineer.contact.error"));
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) throw new Error("Send failed");
      toast.success(t("Engineer.contact.success"));
      setFields(INITIAL_FIELDS);
    } catch {
      toast.error(t("Engineer.contact.error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading
        index="06"
        label={t("Engineer.contact.label")}
        title={t("Engineer.contact.title")}
        subtitle={t("Engineer.contact.subtitle")}
      />

      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-animate="fade-up" className="flex flex-col gap-4 self-start">
          <Card
            as="a"
            href={`mailto:${EMAIL}`}
            className="p-4 flex items-center gap-3"
          >
            <Mail size={16} className="text-emerald-400 shrink-0" />
            <span className="flex flex-col">
              <span className="font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
                {t("Engineer.contact.email")}
              </span>
              <span className="text-sm text-[#e6edf3]">{EMAIL}</span>
            </span>
          </Card>

          <Card
            as="a"
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 flex items-center gap-3"
          >
            <Linkedin size={16} className="text-emerald-400 shrink-0" />
            <span className="flex flex-col">
              <span className="font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
                LinkedIn
              </span>
              <span className="text-sm text-[#e6edf3]">
                /in/sergio-david-full-stack
              </span>
            </span>
          </Card>

          {/* A recruiter who wants to forward you needs a file to attach. */}
          <Card
            as="a"
            href={resumeHref}
            download
            className="p-4 flex items-center gap-3"
          >
            <Download size={16} className="text-emerald-400 shrink-0" />
            <span className="flex flex-col">
              <span className="font-jmono text-[11px] uppercase tracking-widest text-[#5c6873]">
                {t("Engineer.contact.resume")}
              </span>
              <span className="text-sm text-[#e6edf3]">
                {t("Engineer.contact.resumeAction")}
              </span>
            </span>
          </Card>
        </div>

        <div data-animate="fade-up" data-delay="1">
          <Card className="p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate>
              {/* Honeypot — invisible to humans, bots fill it in. */}
              <input
                type="text"
                name="company"
                value={fields.company}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className={LABEL_CLASSES}>
                    {t("Engineer.contact.name")}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={fields.name}
                    onChange={handleChange}
                    className={INPUT_CLASSES}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={LABEL_CLASSES}>
                    {t("Engineer.contact.email")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={fields.email}
                    onChange={handleChange}
                    className={INPUT_CLASSES}
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className={LABEL_CLASSES}>
                  {t("Engineer.contact.subject")}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={fields.subject}
                  onChange={handleChange}
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className={LABEL_CLASSES}>
                  {t("Engineer.contact.message")}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={handleChange}
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="mt-6">
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={14} />
                  {sending
                    ? t("Engineer.contact.sending")
                    : t("Engineer.contact.send")}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </Section>
  );
}
