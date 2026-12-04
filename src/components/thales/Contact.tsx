"use client";

import { TbArrowUpRight } from "react-icons/tb";
import { UseFormInputsSubmit } from "@/hooks/UseFormInputsSubmit";
import type { Content } from "@/content";
import { person, socials } from "@/content/shared";
import { SplitHeading } from "./SplitHeading";
import { Button } from "./Button";

export function Contact({ t, cvLink }: { t: Content["t"]; cvLink?: string }) {
  const c = t.contact;
  const { handleOnChange, handleOnSubmit, inputs, status } = UseFormInputsSubmit({ success: c.sent, error: c.failed });

  return (
    <section className="contact" id="contato">
      <div className="contact__band">
        <div className="contact__intro">
          <SplitHeading className="twoTone" lines={c.heading} />
          <p className="body body--large">{c.text}</p>

          <div className="contact__links">
            <span className="eyebrow">{c.email}</span>
            <a href={`mailto:${person.email}`} className="underlink">
              {person.email}
            </a>
            <span className="eyebrow">{c.socials}</span>
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underlink">
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact__form block" onSubmit={handleOnSubmit}>
          <div className="field">
            <label htmlFor="name" className="eyebrow">
              {c.name}
            </label>
            <input id="name" name="name" type="text" required autoComplete="name" value={inputs.name} onChange={handleOnChange} />
          </div>
          <div className="field">
            <label htmlFor="email" className="eyebrow">
              {c.email}
            </label>
            <input id="email" name="_replyto" type="email" required autoComplete="email" value={inputs.email} onChange={handleOnChange} />
          </div>
          <div className="field">
            <label htmlFor="message" className="eyebrow">
              {c.message}
            </label>
            <textarea id="message" name="message" required minLength={20} maxLength={500} value={inputs.message} onChange={handleOnChange} />
          </div>
          <div className="contact__actions">
            <Button type="submit" disabled={status.submitting}>
              {status.submitting ? c.sending : c.send}
            </Button>
            {cvLink ? (
              <Button href={cvLink} external className="button--light">
                {c.cv} <TbArrowUpRight />
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
