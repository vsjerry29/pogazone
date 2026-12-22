import Link from "next/link";
import { PlanOccasion } from "./planning";
import { whatsappLink } from "./site-config";

export const questions = [
  { question: "How do I book an experience?", answer: "Select the games or live stalls you’re interested in, then share your event type, location and date through the enquiry form. We’ll confirm availability and discuss the details before any booking is agreed." },
  { question: "What does setup involve?", answer: "Space, access, power and staffing depend on the activities and venue. Share your venue layout and operating hours so we can discuss setup requirements." },
  { question: "Can you arrange transportation?", answer: "Tell us the venue location and access arrangements. Transport and setup can be discussed as part of your enquiry, subject to the selected equipment and destination." },
  { question: "Are all experiences available everywhere?", answer: "Catch the Baton and Foosball are our primary games. Other listed activities are offered on request. Availability, staffing and travel are confirmed for each event." },
  { question: "Can activities be customised?", answer: "Share your theme, preferred designs or branding requirements. We’ll confirm which customisations can be arranged for the chosen activity." },
  { question: "Can I purchase a machine?", answer: "You can request a purchase quotation for Catch the Baton or Foosball. Share your destination and quantity so we can confirm the model, specifications, delivery and terms." },
];

export function HomeAbout() {
  return <section className="home-section home-about" id="about" aria-labelledby="about-heading">
    <div className="home-container home-about-layout">
      <h2 id="about-heading">About<br />Pogazone.</h2>
      <div><p className="home-lead">Interactive entertainment for events across India.</p>
        <p>Based in Puducherry, Pogazone brings physical games and live creative stalls to corporate gatherings, weddings, college festivals, exhibitions and private celebrations. We also take enquiries for game machine purchases.</p>
        <div className="home-inline-links"><Link className="home-text-action" href="/game-rentals">Game rentals</Link><Link className="home-text-action" href="/live-stalls">Live stalls</Link><Link className="home-text-action" href="/machine-sales">Machine sales</Link></div>
      </div>
    </div>
  </section>;
}

export function HomeProcess() {
  return <section className="home-section home-process" id="how-it-works" aria-labelledby="process-heading">
    <div className="home-container">
      <div className="home-section-head"><h2 id="process-heading">How it works.</h2><Link className="home-text-action" href="#booking">Start an enquiry</Link></div>
      <ol className="home-steps">
        <li><h3>Select experiences</h3><p>Browse the catalogue and add games or live stalls to your event selection.</p></li>
        <li><h3>Share your requirements</h3><p>Tell us your event type, city, date and approximate guest count.</p></li>
        <li><h3>Confirm availability</h3><p>Send your enquiry through WhatsApp. We’ll discuss availability and the next steps with you.</p></li>
      </ol>
    </div>
  </section>;
}

export function HomeCoverage() {
  return <section className="home-section home-coverage" id="coverage" aria-labelledby="coverage-heading">
    <div className="home-container home-coverage-layout">
      <div><h2 id="coverage-heading">Service<br />coverage.</h2><p className="home-lead">Across India.</p></div>
      <div><p>Enquire about event entertainment in your city or machine delivery to your destination. Travel, access and setup are confirmed against your requirements.</p><Link className="home-text-action" href="#booking">Enquire for your city</Link></div>
    </div>
  </section>;
}

export function HomeAdvantages() {
  return <section className="home-section home-advantages" id="why-pogazone" aria-labelledby="advantages-heading">
    <div className="home-container home-about-layout">
      <h2 id="advantages-heading">Why<br />Pogazone?</h2>
      <dl>
        <div><dt>Games and live stalls</dt><dd>Combine competitive play with creative activities in one event enquiry.</dd></div>
        <div><dt>Event-specific planning</dt><dd>Discuss your guest mix, venue space and schedule before confirming the setup.</dd></div>
        <div><dt>Rental and purchase options</dt><dd>Enquire about a temporary event setup or request a machine purchase quotation.</dd></div>
      </dl>
    </div>
  </section>;
}

export function HomeAgencies() {
  const href = whatsappLink("Hello Pogazone! I represent an event agency and would like to discuss a partnership. Please let me know what details you need.");
  return <section className="home-section home-agencies" id="agency-partnerships" aria-labelledby="agency-heading">
    <div className="home-container home-agency-layout">
      <h2 id="agency-heading">Event agency<br />partnerships.</h2>
      <div><p>Planning entertainment for a client? Share the venue, schedule and activity brief with Pogazone.</p>
        <div className="home-inline-links"><PlanOccasion id="event-agencies">Enquire as an agency</PlanOccasion>{href && <a className="home-text-action" href={href} target="_blank" rel="noopener noreferrer">WhatsApp partnership enquiry</a>}</div>
      </div>
    </div>
  </section>;
}

export function HomeFaq() {
  return <section className="home-section home-faq" id="faq" aria-labelledby="faq-heading">
    <div className="home-container home-about-layout">
      <h2 id="faq-heading">Frequently<br />asked questions.</h2>
      <div className="home-faq-list">{questions.map(item => <details key={item.question}>
        <summary>{item.question}</summary><p>{item.answer}</p>
      </details>)}</div>
    </div>
  </section>;
}

export function HomeFinal() {
  return <section className="home-section home-final" aria-labelledby="final-heading">
    <div className="home-container home-agency-layout"><h2 id="final-heading">Plan your event.</h2>
      <div><p>Share your event details to check availability.</p><Link className="fold" href="#booking">Send an enquiry</Link></div>
    </div>
  </section>;
}
