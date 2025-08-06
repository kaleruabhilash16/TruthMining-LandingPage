import React from "react";

const services = [
  {
    id: "health",
    title: "Health Claim Investigation",
    desc: "Deep verification of health insurance claims to detect fraud.",
  },
  {
    id: "death",
    title: "Death & Personal Accident",
    desc: "Rigorous validation of documentation and circumstances.",
  },
  {
    id: "travel",
    title: "Travel Claim Investigation",
    desc: "Authentication of travel-related claims.",
  },
  {
    id: "audit",
    title: "Hospital Audit",
    desc: "Empanelment and compliance audits.",
  },
  {
    id: "pre-employment",
    title: "Pre Employment Verification",
    desc: "Background verification prior to onboarding.",
  },
];

export default function Services() {
  return (
    <section className="services">
      <div className="inner">
        <h1>Our Services</h1>
        <div className="cards">
          {services.map((s) => (
            <div key={s.id} id={s.id} className="service-card">
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
              <a href="/contact" className="btn-primary">
                Request Service
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
