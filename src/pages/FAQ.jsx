import React, { useState } from "react";

const faqs = [
  {
    q: "How long does an investigation take?",
    a: "Typically 3–7 business days depending on complexity.",
  },
  {
    q: "Is the information confidential?",
    a: "Yes, all data is handled with strict confidentiality.",
  },
  {
    q: "How do I request a service?",
    a: "Use the contact page or the 'Request Service' buttons.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="faq">
      <div className="inner">
        <h1>FAQ</h1>
        {faqs.map((f, i) => (
          <div
            key={i}
            className="faq-item"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="question">
              {f.q} <span>{open === i ? "−" : "+"}</span>
            </div>
            {open === i && <div className="answer">{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
