import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ChevronDown, MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { toast } from "react-toastify";
import "./Contact.css";

const faqs = [
  {
    q: "What types of cement do you supply?",
    a: "We supply OPC Grade 53, PPC pozzolana blends, Portland slag cement (PSC), and white masonry cement across ten authorized mills.",
  },
  {
    q: "How do I select the right grade for my pour?",
    a: "Use OPC 53 for beams, slabs, and high-load columns; PPC or PSC for foundations, plastering, and coastal exposure; and white cement for architectural finishes.",
  },
  {
    q: "What is the minimum order value for free dispatch?",
    a: "Orders above ₹20,000 qualify for free dispatch within a 150 km radius of our Hyderabad, Vizag, or Chennai terminals.",
  },
  {
    q: "How are deliveries scheduled?",
    a: "Standard and expedited flatbed deliveries leave directly from our regional terminals and align with your concrete pouring window.",
  },
  {
    q: "Are volume discounts available for bulk orders?",
    a: "Yes. Tiered mill rates apply starting at 200 bags and 500 bags without broker markups. Contact our desk for recurring project supply.",
  },
];

export default function Contact() {
  const form = useRef();
  const [openFaq, setOpenFaq] = useState(0);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm("service_ez0wkmi", "template_bc3ksxv", form.current, "Bl5okIRFJYUOsJFNV")
      .then(
        () => {
          toast.success("Message sent to dispatch desk");
          e.target.reset();
        },
        () => {
          toast.error("Failed to send message");
        }
      );
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="wrap">
          <h1>Dispatch & support</h1>
          <p>Reach our terminal desk for bulk quotes, grade specs, or delivery scheduling.</p>
        </div>
      </div>

      <div className="wrap contact-grid">
        <section className="faq-col" aria-label="Frequently asked questions">
          <h2>Common questions</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className="faq-item" key={faq.q}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      strokeWidth={1.6}
                      className={`faq-chevron ${isOpen ? "is-open" : ""}`}
                    />
                  </button>
                  {isOpen && <div className="faq-body">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="contact-card">
          <div className="contact-info-grid">
            <div className="contact-info-item">
              <MapPin size={16} strokeWidth={1.8} color="#B8F22E" />
              <div>
                <h3>Head office</h3>
                <p>Greater Hyderabad, 500090, Telangana</p>
              </div>
            </div>
            <div className="contact-info-item">
              <Mail size={16} strokeWidth={1.8} color="#B8F22E" />
              <div>
                <h3>Email</h3>
                <p className="mono">atcementshelp@gmail.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <Phone size={16} strokeWidth={1.8} color="#B8F22E" />
              <div>
                <h3>Phone</h3>
                <p className="mono">+91 9700 500 527</p>
              </div>
            </div>
            <div className="contact-info-item">
              <Clock size={16} strokeWidth={1.8} color="#B8F22E" />
              <div>
                <h3>Desk hours</h3>
                <p>Mon – Fri, 9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>

          <form ref={form} className="contact-form" onSubmit={sendEmail}>
            <h2>Send a message</h2>
            <label className="field-label">
              <span>Your name</span>
              <input type="text" name="name" className="field-input" placeholder="Full name" required />
            </label>
            <label className="field-label">
              <span>Email address</span>
              <input type="email" name="email" className="field-input" placeholder="Work email" required />
            </label>
            <label className="field-label">
              <span>Message</span>
              <textarea
                name="message"
                rows="4"
                className="field-input field-textarea"
                placeholder="Share your required grade, bag count, and delivery location"
                required
              />
            </label>
            <button type="submit" className="btn-primary">
              <Send size={15} strokeWidth={1.6} />
              Send message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
