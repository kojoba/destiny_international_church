import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Church,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";

import "../styles/contact.css";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "General Enquiry",
  message: "",
};

const contactDetails = [
  {
    id: 1,
    title: "Visit Us",
    value: "Destiny International Church, Accra, Ghana",
    note: "Join us for worship and fellowship.",
    icon: MapPin,
    link: null,
  },
  {
    id: 2,
    title: "Call Us",
    value: "+233 20 000 0000",
    note: "Monday to Friday, 9:00 AM – 5:00 PM",
    icon: Phone,
    link: "tel:+233200000000",
  },
  {
    id: 3,
    title: "Email Us",
    value: "info@destinyinternational.org",
    note: "We usually respond within one working day.",
    icon: Mail,
    link: "mailto:info@destinyinternational.org",
  },
];

const serviceTimes = [
  {
    day: "Sunday",
    title: "First Worship Service",
    time: "8:00 AM – 9:45 AM",
  },
  {
    day: "Sunday",
    title: "Second Worship Service",
    time: "10:30 AM – 12:30 PM",
  },
  {
    day: "Wednesday",
    title: "Bible Study and Prayer",
    time: "6:00 PM – 7:30 PM",
  },
  {
    day: "Friday",
    title: "Prayer Meeting",
    time: "6:00 PM – 7:30 PM",
  },
];

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [name]: "",
      }));
    }

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Your message should contain at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
      return;
    }

    console.log("Contact form submitted:", formData);

    setIsSubmitted(true);
    setErrors({});
    setFormData(initialForm);
  };

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero__overlay" />

        <div className="container contact-hero__content">
          <span>Contact Destiny International Church</span>

          <h1>
            We would be glad
            <br />
            to hear from you.
          </h1>

          <p>
            Contact us with your questions, prayer requests, ministry enquiries
            or plans to visit. Our team is ready to assist you.
          </p>

          <a href="#contact-form" className="btn btn-primary">
            Send a Message
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="section contact-details">
        <div className="container">
          <div className="contact-heading contact-heading--center">
            <span className="section-label">Get in Touch</span>

            <h2 className="section-title">
              Connect with our church office.
            </h2>

            <p className="section-description">
              Reach us by phone, email or visit the church during our office
              hours and service times.
            </p>
          </div>

          <div className="contact-details__grid">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <article className="contact-detail-card" key={detail.id}>
                  <div className="contact-detail-card__icon">
                    <Icon size={27} />
                  </div>

                  <h3>{detail.title}</h3>

                  {detail.link ? (
                    <a href={detail.link}>{detail.value}</a>
                  ) : (
                    <p className="contact-detail-card__value">
                      {detail.value}
                    </p>
                  )}

                  <p>{detail.note}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section section-light contact-form-section"
        id="contact-form"
      >
        <div className="container contact-form-section__grid">
          <div className="contact-form-section__content">
            <span className="section-label">Send Us a Message</span>

            <h2 className="section-title">
              Tell us how we can assist you.
            </h2>

            <p>
              Complete the form and a member of our team will respond as soon as
              possible.
            </p>

            <div className="contact-form-section__points">
              <div>
                <CheckCircle2 size={20} />

                <span>General church enquiries</span>
              </div>

              <div>
                <CheckCircle2 size={20} />

                <span>Planning your first visit</span>
              </div>

              <div>
                <CheckCircle2 size={20} />

                <span>Ministry and event information</span>
              </div>

              <div>
                <CheckCircle2 size={20} />

                <span>Prayer and pastoral support</span>
              </div>
            </div>

            <div className="contact-form-section__notice">
              <MessageSquare size={22} />

              <div>
                <strong>Need urgent pastoral assistance?</strong>
                <p>
                  Call the church office directly on{" "}
                  <a href="tel:+233200000000">+233 20 000 0000</a>.
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {isSubmitted && (
              <div className="contact-form__success" role="status">
                <CheckCircle2 size={22} />

                <div>
                  <strong>Message sent successfully.</strong>
                  <p>
                    Thank you for contacting us. Our team will respond shortly.
                  </p>
                </div>
              </div>
            )}

            <div className="contact-form__row">
              <div className="contact-form__group">
                <label htmlFor="firstName">
                  First name <span>*</span>
                </label>

                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter your first name"
                  className={errors.firstName ? "input-error" : ""}
                />

                {errors.firstName && (
                  <small className="contact-form__error">
                    {errors.firstName}
                  </small>
                )}
              </div>

              <div className="contact-form__group">
                <label htmlFor="lastName">
                  Last name <span>*</span>
                </label>

                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter your last name"
                  className={errors.lastName ? "input-error" : ""}
                />

                {errors.lastName && (
                  <small className="contact-form__error">
                    {errors.lastName}
                  </small>
                )}
              </div>
            </div>

            <div className="contact-form__row">
              <div className="contact-form__group">
                <label htmlFor="email">
                  Email address <span>*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={errors.email ? "input-error" : ""}
                />

                {errors.email && (
                  <small className="contact-form__error">
                    {errors.email}
                  </small>
                )}
              </div>

              <div className="contact-form__group">
                <label htmlFor="phone">Phone number</label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+233..."
                />
              </div>
            </div>

            <div className="contact-form__group">
              <label htmlFor="subject">Subject</label>

              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Plan a Visit">Plan a Visit</option>
                <option value="Prayer Request">Prayer Request</option>
                <option value="Ministry Enquiry">Ministry Enquiry</option>
                <option value="Event Registration">Event Registration</option>
                <option value="Pastoral Support">Pastoral Support</option>
              </select>
            </div>

            <div className="contact-form__group">
              <label htmlFor="message">
                Message <span>*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we assist you?"
                className={errors.message ? "input-error" : ""}
              />

              {errors.message && (
                <small className="contact-form__error">
                  {errors.message}
                </small>
              )}
            </div>

            <button type="submit" className="btn btn-primary contact-form__button">
              Send Message
              <Send size={18} />
            </button>

            <p className="contact-form__privacy">
              By submitting this form, you agree that the church may contact you
              regarding your enquiry.
            </p>
          </form>
        </div>
      </section>

      <section className="section contact-visit">
        <div className="container contact-visit__grid">
          <div className="contact-visit__map">
            <div className="contact-visit__map-placeholder">
              <MapPin size={46} />

              <h3>Destiny International Church</h3>

              <p>Accra, Ghana</p>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="contact-visit__content">
            <span className="section-label">Visit Our Church</span>

            <h2 className="section-title">
              Join us for worship this week.
            </h2>

            <p>
              Whether this is your first church visit or you are looking for a
              new church family, we will be glad to welcome you.
            </p>

            <div className="contact-service-times">
              {serviceTimes.map((service) => (
                <article
                  className="contact-service-time"
                  key={`${service.day}-${service.time}`}
                >
                  <div className="contact-service-time__icon">
                    <Clock3 size={21} />
                  </div>

                  <div>
                    <span>{service.day}</span>
                    <h3>{service.title}</h3>
                    <p>{service.time}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-prayer">
        <div className="container contact-prayer__grid">
          <div className="contact-prayer__icon">
            <Church size={50} />
          </div>

          <div className="contact-prayer__content">
            <span>Prayer and Pastoral Support</span>

            <h2>You do not have to face difficult moments alone.</h2>

            <p>
              Share a prayer request or contact our pastoral team for
              encouragement, guidance and confidential spiritual support.
            </p>
          </div>

          <a
            href="#contact-form"
            className="btn btn-primary"
            onClick={() =>
              setFormData((previousData) => ({
                ...previousData,
                subject: "Prayer Request",
              }))
            }
          >
            Submit Prayer Request
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="contact-cta">
        <div className="contact-cta__overlay" />

        <div className="container contact-cta__content">
          <span>We Look Forward to Meeting You</span>

          <h2>
            Come as you are and experience faith, family and community.
          </h2>

          <p>
            Join us at Grace Community Church and discover a welcoming place to
            worship, grow and serve.
          </p>

          <div className="contact-cta__actions">
            <a href="#contact-form" className="btn btn-primary">
              Plan Your Visit
              <ArrowRight size={18} />
            </a>

            <a href="tel:+233200000000" className="btn btn-outline">
              Call Church Office
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;