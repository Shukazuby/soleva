"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return <footer className="footer page-space">
      <div className="footer-top">
        <div className="newsletter"><p className="eyebrow">THE SOLEVA LETTER</p><h2>Good things come in pairs.</h2><p>New styles, fresh edits and a little outfit inspiration.</p>
          <form onSubmit={event => {
            event.preventDefault();
            setSubscribed(true);
          }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required autoComplete="email" /><button aria-label="Sign up for the demo newsletter"><ArrowRight size={23} /></button></form>
          <p className="newsletter-status" role="status">{subscribed ? "Thanks for trying the newsletter signup." : "Demo signup. No emails are sent."}</p>
        </div>
        <div className="footer-links"><h3>Explore</h3><Link href="/#shop">Shop</Link><Link href="/#lookbook">Lookbook</Link><Link href="/#story">Our Story</Link></div>
        <div className="footer-links"><h3>Help</h3><Link href="/#help">Size, care &amp; FAQs</Link><a href="mailto:hello@soleva.example">hello@soleva.example</a><span>Lagos, Nigeria</span></div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">SOLEVA<span>.</span></div>
      <div className="footer-bottom"><span>© SOLEVA. Fictional footwear concept.</span><a href="#main">Back to top ↑</a></div>
    </footer>;
}
