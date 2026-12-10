import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { products } from '../data/products';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  product: 'General Collection Enquiry',
  message: '',
};

function validateEnquiry(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!values.product) {
    errors.product = 'Please select a product of interest.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function ContactSection({ preselectedProduct }) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  useEffect(() => {
    if (preselectedProduct) {
      setFormValues((prev) => ({
        ...prev,
        product: preselectedProduct,
      }));
      setSubmittedEnquiry(null);
    }
  }, [preselectedProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateEnquiry(formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedEnquiry({
      ...formValues,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      phone: formValues.phone.trim(),
      message: formValues.message.trim(),
    });
    setFormValues(INITIAL_FORM);
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setErrors({});
    setFormValues(INITIAL_FORM);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-section__grid">
        <div className="contact-section__intro">
          <span className="section-label">Enquiries</span>
          <h2 className="section-heading contact-section__heading">
            Let&rsquo;s Connect
          </h2>
          <p className="section-lead contact-section__lead">
            For product information and business enquiries, get in touch with
            Rishika Gold.
          </p>

          <div className="contact-section__details">
            <div className="contact-section__detail-item">
              <span className="contact-section__detail-label">Collection</span>
              <p className="contact-section__detail-text">
                Havan Dhuni · Parijatam Harshingar · Sweet Moon · Divine Aura ·
                Vaidik Aroma
              </p>
            </div>
            <div className="contact-section__detail-item">
              <span className="contact-section__detail-label">Pack Format</span>
              <p className="contact-section__detail-text">
                100 g Premium Agarbatti Boxes
              </p>
            </div>
          </div>
        </div>

        <div className="contact-section__panel">
          {submittedEnquiry ? (
            <div className="enquiry-success" role="status" aria-live="polite">
              <div className="enquiry-success__icon" aria-hidden="true">
                <Check size={20} strokeWidth={1.75} />
              </div>
              <h3 className="enquiry-success__title">
                Enquiry Recorded Locally
              </h3>
              <p className="enquiry-success__copy">
                Thank you, {submittedEnquiry.name}. Your enquiry details for{' '}
                <strong>{submittedEnquiry.product}</strong> have been validated
                and confirmed on this page. As this is a frontend-only website,
                no email or external submission has been transmitted.
              </p>

              <dl className="enquiry-success__summary">
                <div>
                  <dt>Name</dt>
                  <dd>{submittedEnquiry.name}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{submittedEnquiry.email}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{submittedEnquiry.phone}</dd>
                </div>
                <div>
                  <dt>Product of Interest</dt>
                  <dd>{submittedEnquiry.product}</dd>
                </div>
                <div>
                  <dt>Message</dt>
                  <dd>{submittedEnquiry.message}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Rishika Gold product enquiry form"
            >
              <div className="enquiry-form__field">
                <label htmlFor="enquiry-name" className="enquiry-form__label">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formValues.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={`enquiry-form__input ${
                    errors.name ? 'enquiry-form__input--error' : ''
                  }`}
                />
                {errors.name && (
                  <p id="error-name" className="enquiry-form__error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="enquiry-form__row">
                <div className="enquiry-form__field">
                  <label htmlFor="enquiry-email" className="enquiry-form__label">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formValues.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`enquiry-form__input ${
                      errors.email ? 'enquiry-form__input--error' : ''
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="enquiry-form__error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="enquiry-form__field">
                  <label htmlFor="enquiry-phone" className="enquiry-form__label">
                    Phone Number <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your contact number"
                    value={formValues.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`enquiry-form__input ${
                      errors.phone ? 'enquiry-form__input--error' : ''
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" className="enquiry-form__error" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="enquiry-form__field">
                <label htmlFor="enquiry-product" className="enquiry-form__label">
                  Product of Interest <span aria-hidden="true">*</span>
                </label>
                <select
                  id="enquiry-product"
                  name="product"
                  value={formValues.product}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.product)}
                  aria-describedby={errors.product ? 'error-product' : undefined}
                  className={`enquiry-form__input ${
                    errors.product ? 'enquiry-form__input--error' : ''
                  }`}
                >
                  <option value="General Collection Enquiry">
                    General Collection Enquiry
                  </option>
                  {products.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} ({item.packSize})
                    </option>
                  ))}
                </select>
                {errors.product && (
                  <p id="error-product" className="enquiry-form__error" role="alert">
                    {errors.product}
                  </p>
                )}
              </div>

              <div className="enquiry-form__field">
                <label htmlFor="enquiry-message" className="enquiry-form__label">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  placeholder="Share your product or business enquiry details..."
                  value={formValues.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`enquiry-form__input enquiry-form__textarea ${
                    errors.message ? 'enquiry-form__input--error' : ''
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="enquiry-form__error" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-primary enquiry-form__submit">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
