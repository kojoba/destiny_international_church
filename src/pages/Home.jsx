import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Play,
  Users,
  HeartHandshake,
  BookOpen,
  Baby,
} from "lucide-react";

import "../styles/home.css";

const ministries = [
  {
    id: 1,
    title: "Children’s Ministry",
    description:
      "A safe and engaging environment where children learn about God and grow in faith.",
    icon: Baby,
  },
  {
    id: 2,
    title: "Youth Ministry",
    description:
      "Helping young people build strong faith, meaningful relationships and godly character.",
    icon: Users,
  },
  {
    id: 3,
    title: "Bible Study",
    description:
      "Growing together through practical teaching, fellowship and a deeper understanding of Scripture.",
    icon: BookOpen,
  },
  {
    id: 4,
    title: "Community Outreach",
    description:
      "Serving families, supporting communities and sharing the love of Christ through practical action.",
    icon: HeartHandshake,
  },
];

const events = [
  {
    id: 1,
    day: "18",
    month: "AUG",
    title: "Annual Youth Conference",
    time: "9:00 AM",
    location: "Main Church Auditorium",
  },
  {
    id: 2,
    day: "24",
    month: "AUG",
    title: "Community Health Outreach",
    time: "8:30 AM",
    location: "Community Centre",
  },
  {
    id: 3,
    day: "01",
    month: "SEP",
    title: "Thanksgiving Service",
    time: "10:00 AM",
    location: "Main Church Auditorium",
  },
];

function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__overlay" />

        <div className="container home-hero__content">
          <span className="home-hero__eyebrow">
            Welcome to Destiny International Church
          </span>

          <h1>
            A place to belong,
            <span> grow and encounter God.</span>
          </h1>

          <p>
            Join a loving community committed to worship, spiritual growth,
            service and sharing the hope of Jesus Christ.
          </p>

          <div className="home-hero__actions">
            <Link to="/contact" className="btn btn-primary">
              Plan Your Visit
              <ArrowRight size={18} />
            </Link>

            <Link to="/sermons" className="btn btn-outline">
              <Play size={18} fill="currentColor" />
              Watch Sermons
            </Link>
          </div>

          <div className="home-hero__details">
            <div>
              <Clock3 size={20} />
              <span>
                <strong>Sunday Worship</strong>
                8:00 AM & 10:30 AM
              </span>
            </div>

            <div>
              <MapPin size={20} />
              <span>
                <strong>Our Location</strong>
                Teshie, Accra
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-welcome">
        <div className="container home-welcome__grid">
          <div className="home-welcome__images">
            <img
              src="/images/church-worship.png"
              alt="Church members worshipping"
              className="home-welcome__image-main"
            />

            <div className="home-welcome__experience">
              <strong>20+</strong>
              <span>Years of faith and service</span>
            </div>
          </div>

          <div className="home-welcome__content">
            <span className="section-label">Welcome Home</span>

            <h2 className="section-title">
              More than a church, we are a family.
            </h2>

            <p>
              Grace Community Church is a Christ-centred community where people
              from every background can experience God, discover purpose and
              grow in faith.
            </p>

            <p>
              Whether you are exploring Christianity, looking for a church
              family or seeking a place to serve, there is a place for you here.
            </p>

            <div className="home-welcome__values">
              <div>
                <span>01</span>

                <div>
                  <h3>Christ-centred worship</h3>
                  <p>We gather to honour God and grow in His presence.</p>
                </div>
              </div>

              <div>
                <span>02</span>

                <div>
                  <h3>Genuine community</h3>
                  <p>We build meaningful relationships and support one another.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="home-text-link">
              Discover Our Story
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="container">
          <div className="home-services__heading">
            <div>
              <span className="section-label section-label--light">
                Join Us This Week
              </span>

              <h2>Worship with us</h2>
            </div>

            <p>
              Come as you are and experience uplifting worship, practical
              teaching and meaningful fellowship.
            </p>
          </div>

          <div className="home-services__grid">
            <article className="service-card">
              <div className="service-card__icon">
                <CalendarDays size={25} />
              </div>

              <div>
                <span>Sunday</span>
                <h3>First Worship Service</h3>
                <p>8:00 AM – 9:45 AM</p>
              </div>
            </article>

            <article className="service-card">
              <div className="service-card__icon">
                <CalendarDays size={25} />
              </div>

              <div>
                <span>Sunday</span>
                <h3>Second Worship Service</h3>
                <p>10:30 AM – 12:30 PM</p>
              </div>
            </article>

            <article className="service-card">
              <div className="service-card__icon">
                <BookOpen size={25} />
              </div>

              <div>
                <span>Wednesday</span>
                <h3>Bible Study & Prayer</h3>
                <p>6:00 PM – 7:30 PM</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section home-ministries">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="section-label">Find Your Place</span>

              <h2 className="section-title">
                Grow, connect and serve through our ministries.
              </h2>
            </div>

            <Link to="/ministries" className="home-outline-link">
              View All Ministries
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="home-ministries__grid">
            {ministries.map((ministry) => {
              const Icon = ministry.icon;

              return (
                <article className="ministry-card" key={ministry.id}>
                  <div className="ministry-card__icon">
                    <Icon size={28} />
                  </div>

                  <h3>{ministry.title}</h3>
                  <p>{ministry.description}</p>

                  <Link to="/ministries">
                    Learn More
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-light home-events">
        <div className="container home-events__grid">
          <div className="home-events__content">
            <span className="section-label">Upcoming Events</span>

            <h2 className="section-title">
              There is always something happening.
            </h2>

            <p className="section-description">
              Join us for programmes designed to strengthen faith, build
              relationships and serve our community.
            </p>

            <Link to="/events" className="btn btn-primary">
              View All Events
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="home-events__list">
            {events.map((event) => (
              <article className="event-row" key={event.id}>
                <div className="event-row__date">
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                </div>

                <div className="event-row__content">
                  <h3>{event.title}</h3>

                  <div className="event-row__meta">
                    <span>
                      <Clock3 size={16} />
                      {event.time}
                    </span>

                    <span>
                      <MapPin size={16} />
                      {event.location}
                    </span>
                  </div>
                </div>

                <Link to="/events" aria-label={`View ${event.title}`}>
                  <ArrowRight size={20} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-sermon">
        <div className="container home-sermon__grid">
          <div className="home-sermon__media">
            <img
              src="/images/latest-sermon.png"
              alt="Pastor preaching during a church service"
            />

            <button
              type="button"
              className="home-sermon__play"
              aria-label="Play latest sermon"
            >
              <Play size={28} fill="currentColor" />
            </button>
          </div>

          <div className="home-sermon__content">
            <span className="section-label">Latest Message</span>

            <h2 className="section-title">
              Walking by faith in uncertain times.
            </h2>

            <p className="home-sermon__speaker">
              Message by <strong>Pastor Daniel Mensah</strong>
            </p>

            <p>
              Discover how trusting God’s promises can give you strength,
              direction and peace even when the road ahead is unclear.
            </p>

            <div className="home-sermon__actions">
              <Link to="/sermons" className="btn btn-primary">
                Watch Message
                <Play size={17} fill="currentColor" />
              </Link>

              <Link to="/sermons" className="home-text-link">
                Browse All Sermons
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta__overlay" />

        <div className="container home-cta__content">
          <span>There is a place for you here.</span>

          <h2>Take your next step with Grace Community Church.</h2>

          <p>
            Join us this Sunday, connect with a ministry or speak with someone
            from our church family.
          </p>

          <div className="home-cta__actions">
            <Link to="/contact" className="btn btn-primary">
              Plan a Visit
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="btn btn-outline">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;