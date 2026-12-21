import { useState, type FormEvent } from "react";
import { SocialLinks } from "../components/SocialLinks";
import { site } from "../data/site";

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (response.ok && result.ok) {
        form.reset();
        setStatus("sent");
        setMessage("Thanks for reaching out. Your message was sent.");
        return;
      }

      setStatus("error");
      setMessage(
        result.error ??
          "The form could not send your message. Please use the direct contact details.",
      );
    } catch {
      setStatus("error");
      setMessage(
        "The form could not send your message. Please use the direct contact details.",
      );
    }
  }

  return (
    <section className="contact-layout">
      <div className="content-card">
        <p className="eyebrow">Get in touch</p>
        <h1>Contact</h1>
        <p className="contact-name">{site.name}</p>
        <p>
          <a href={site.mailto}>{site.email}</a>
        </p>
        <p>
          Tel: <a href={site.phoneHref}>{site.phoneDisplay}</a>
        </p>
        <SocialLinks />
        <p className="contact-fallback">
          Prefer to write directly? Email{" "}
          <a href={site.mailto}>{site.email}</a> or call{" "}
          <a href={site.phoneHref}>{site.phoneDisplay}</a>.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="contact-form__message">
          Message
          <textarea name="message" rows={7} required />
        </label>
        <label className="honeypot" aria-hidden="true">
          Company
          <input
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
        <button className="button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        {message ? (
          <p
            className={status === "sent" ? "form-status is-success" : "form-status is-error"}
            role="status"
          >
            {message}{" "}
            {status === "error" ? (
              <a href={site.mailto}>Email {site.email}</a>
            ) : null}
          </p>
        ) : null}
      </form>
    </section>
  );
}
