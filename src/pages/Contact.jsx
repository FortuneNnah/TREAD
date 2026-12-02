import { useState } from "react";

const EMPTY = { name: "", email: "", topic: "Order help", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend or a form service (Formspree, EmailJS...)
    setSent(true);
    setForm(EMPTY);
  };

  return (
    <main className="page">
      <section className="section contact">
        <div>
          <h1 className="section__title">Contact us</h1>
          <p>Questions about an order, sizing or a return? Send a message and we will reply within two working days.</p>
          <ul className="contact__info">
            <li>hello@tread.example</li>
            <li>+000 000 000 0000</li>
            <li>Mon to Fri, 9am to 5pm</li>
          </ul>
        </div>

        {sent ? (
          <p className="contact__thanks" role="status">Thanks, your message is on its way. We will be in touch soon.</p>
        ) : (
          <form className="form" onSubmit={submit}>
            <label>Name
              <input name="name" value={form.name} onChange={update} required />
            </label>
            <label>Email
              <input name="email" type="email" value={form.email} onChange={update} required />
            </label>
            <label>Topic
              <select name="topic" value={form.topic} onChange={update}>
                <option>Order help</option>
                <option>Sizing</option>
                <option>Returns</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Message
              <textarea name="message" rows="5" value={form.message} onChange={update} required />
            </label>
            <button className="btn" type="submit">Send message</button>
          </form>
        )}
      </section>
    </main>
  );
}