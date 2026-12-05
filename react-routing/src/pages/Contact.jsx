import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(formData.name.trim() || 'there');
    setFormData(initialForm);
  };

  return (
    <div className="page">
      <section className="page-header">
        <span className="eyebrow">Contact</span>
        <h1>Start a conversation.</h1>
        <p className="lead">
          Have a question about a service or want to discuss a project? Send a
          note below or reach us through our studio channels.
        </p>
      </section>

      <div className="contact-layout">
        <section className="card">
          <h2>Send a Message</h2>
          {submittedName ? (
            <div className="form-feedback" role="status">
              <p>
                Thanks, <strong>{submittedName}</strong>! Your message has been
                recorded locally for this demo session.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSubmittedName('')}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell us a bit about what you're looking to build..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          )}
        </section>

        <aside className="card contact-info">
          <h2>Studio Details</h2>
          <dl className="info-list">
            <div>
              <dt>Email</dt>
              <dd>hello@northstar-demo.local</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Monday – Friday, 9:00 AM – 5:30 PM</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Remote-first &bull; Worldwide</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

export default Contact;
