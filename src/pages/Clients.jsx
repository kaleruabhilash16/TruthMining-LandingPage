import React from "react";

const clients = [
  { name: "Client One", logo: "/assets/clients/logo1.png" },
  { name: "Client Two", logo: "/assets/clients/logo2.png" },
];

export default function Clients() {
  return (
    <section className="clients">
      <div className="inner">
        <h1>Our Clients</h1>
        <div className="logo-grid">
          {clients.map((c) => (
            <div key={c.name} className="logo-wrapper">
              <img src={c.logo} alt={c.name} loading="lazy" />
              <div>{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
