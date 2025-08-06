import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setStatus("Sent!");
          e.target.reset();
        },
        () => {
          setStatus("Failed to send.");
        }
      );
  };

  return (
    <section className="contact">
      <div className="inner">
        <h1>Contact Us</h1>
        <form ref={formRef} onSubmit={sendEmail}>
          <div className="row">
            <input name="user_name" placeholder="Name" required />
            <input
              name="user_email"
              type="email"
              placeholder="Email"
              required
            />
          </div>
          <input name="subject" placeholder="Subject" required />
          <textarea name="message" placeholder="Message" required rows={5} />
          <button type="submit" className="btn-primary">
            Send Message
          </button>
          {status && <div className="status">{status}</div>}
        </form>
      </div>
    </section>
  );
}
