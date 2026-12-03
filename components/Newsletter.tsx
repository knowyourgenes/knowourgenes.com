"use client";

import { useState } from "react";
import type { HomepageContent } from "../sanity/fetch";

// TODO: this form does not send anything anywhere. There is no
// /api/subscribe route and no email-service integration in this repo, so
// every address typed here is discarded. The success message below used to
// claim the user had subscribed, which was untrue - it has been replaced
// with honest copy. Wire up a real endpoint or remove the form entirely.
export default function Newsletter({ content }: { content: HomepageContent }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section id="newsletter" className="block section">
      <div className="container">
        <div className="newsletter__box">
          <h2 className="newsletter__title">{content.newsletterTitle}</h2>
          {content.newsletterBody ? (
            <p className="newsletter__body">{content.newsletterBody}</p>
          ) : null}

          {done ? (
            <p
              className="newsletter__body"
              style={{ marginTop: 22, fontWeight: 600 }}
            >
              Thanks for your interest. Email signups aren&apos;t switched on
              yet, so nothing was sent - please check back soon.
            </p>
          ) : (
            <form
              className="newsletter__form"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setDone(true);
              }}
            >
              <input
                className="newsletter__input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={content.newsletterPlaceholder || "your@email.com"}
                aria-label="Email address"
              />
              <button type="submit" className="btn newsletter__btn">
                {content.newsletterCta || "Subscribe"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
