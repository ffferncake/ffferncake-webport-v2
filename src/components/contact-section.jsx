"use client";
import Image from "next/image";
import { useState } from "react";
import emailjs from "emailjs-com";
import { profile, socials } from "../data/portfolio";

// EmailJS keys are public by design (they can only send this template).
const EMAILJS = { service: "service_xzyo77j", template: "template_hua0n4a", publicKey: "NFyFFPYZ2gdUOlgMg" };

export default function ContactSection() {
  const [status, setStatus] = useState("idle");

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    setStatus("sending");
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, {
        to_email: profile.email,
        from_email: d.get("email"),
        subject: d.get("subject"),
        message_html: d.get("message"),
      }, EMAILJS.publicKey);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact block" aria-labelledby="contact-title">
      <div className="contact-left">
        <Image className="contact-memoji" src="/images/journey/fern-portrait-laptop.png" alt="Illustration of Fern peeking over her laptop" width={260} height={258} />
        <h2 id="contact-title">Next stop: your project?</h2>
        <p>Tell me about the map, the data or the role. You can also email me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
        <p><a className="cv-link" href={profile.cv} target="_blank" rel="noreferrer">Open my CV</a></p>
        <ul className="socials" aria-label="Elsewhere">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                <Image src={s.icon} alt="" width={20} height={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <form className="contact-form" onSubmit={send}>
        <label>Your email<input type="email" name="email" required autoComplete="email" placeholder="you@example.com" /></label>
        <label>Subject<input name="subject" required placeholder="What it's about" /></label>
        <label>Message<textarea name="message" rows={6} required placeholder="A few lines about the project, data or role" /></label>
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
        <p className={`form-status is-${status}`} role="status" aria-live="polite">
          {status === "sent" && "Message sent. I'll reply to the email you entered."}
          {status === "error" && <>The message couldn&apos;t be sent. Try again, or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
        </p>
      </form>
    </section>
  );
}
