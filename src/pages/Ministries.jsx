import { Link } from "react-router-dom";
import {
  ArrowRight,
  Baby,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Globe2,
  HandHeart,
  HeartHandshake,
  MapPin,
  Music2,
  UserRound,
  Users,
} from "lucide-react";

import "../styles/ministries.css";

const ministries = [
  {
    id: 1,
    title: "Children’s Ministry",
    category: "Children",
    description:
      "A safe, welcoming and engaging environment where children learn biblical truth and grow in their relationship with God.",
    schedule: "Sundays during worship services",
    location: "Children’s Ministry Hall",
    icon: Baby,
    image: "/images/ministry-children.png",
  },
  {
    id: 2,
    title: "Youth Ministry",
    category: "Young People",
    description:
      "Helping young people develop strong faith, godly character, healthy relationships and confidence in their purpose.",
    schedule: "Saturdays at 4:00 PM",
    location: "Youth Fellowship Centre",
    icon: Users,
    image: "/images/ministry-youth.png",
  },
  {
    id: 3,
    title: "Women’s Ministry",
    category: "Women",
    description:
      "Equipping women through prayer, mentorship, fellowship, biblical teaching and practical support.",
    schedule: "Second Saturday of every month",
    location: "Main Church Auditorium",
    icon: UserRound,
    image: "/images/ministry-women.png",
  },
  {
    id: 4,
    title: "Men’s Ministry",
    category: "Men",
    description:
      "Developing responsible, spiritually mature men who lead their families and serve their communities faithfully.",
    schedule: "First Saturday of every month",
    location: "Conference Hall",
    icon: Users,
    image: "/images/ministry-men.png",
  },
  {
    id: 5,
    title: "Music and Worship",
    category: "Worship",
    description:
      "Serving the church through music, worship leadership, instrumental ministry and creative expression.",
    schedule: "Thursdays at 6:00 PM",
    location: "Main Church Auditorium",
    icon: Music2,
    image: "/images/ministry-worship.png",
  },
  {
    id: 6,
    title: "Prayer Ministry",
    category: "Prayer",
    description:
      "Creating opportunities for intercession, spiritual support and consistent prayer for individuals, families and communities.",
    schedule: "Fridays at 6:00 PM",
    location: "Prayer Chapel",
    icon: HandHeart,
    image: "/images/ministry-prayer.png",
  },
  {
    id: 7,
    title: "Bible Study Ministry",
    category: "Discipleship",
    description:
      "Helping believers understand Scripture, apply biblical principles and mature in their Christian walk.",
    schedule: "Wednesdays at 6:00 PM",
    location: "Main Church Auditorium",
    icon: BookOpen,
    image: "/images/ministry-bible-study.png",
  },
  {
    id: 8,
    title: "Community Outreach",
    category: "Outreach",
    description:
      "Serving local communities through evangelism, education, health initiatives, donations and practical assistance.",
    schedule: "Selected Saturdays",
    location: "Various communities",
    icon: HeartHandshake,
    image: "/images/ministry-outreach.png",
  },
];

const involvementSteps = [
  {
    number: "01",
    title: "Explore",
    description:
      "Review the ministries and identify where your interests, gifts and experience may be most useful.",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Speak with a ministry leader or complete the ministry interest form to learn more.",
  },
  {
    number: "03",
    title: "Attend",
    description:
      "Join a ministry meeting, orientation session or upcoming activity.",
  },
  {
    number: "04",
    title: "Serve",
    description:
      "Become an active participant and use your gifts to support others and advance the mission of the church.",
  },
];

function Ministries() {
  return (
    <>
      <section className="ministries-hero">
        <div className="ministries-hero__overlay" />

        <div className="container ministries-hero__content">
          <span>Our Ministries</span>

          <h1>
            Find your place to
            <br />
            grow, connect and serve.
          </h1>

          <p>
            Our ministries create opportunities for every age and stage of life
            to build relationships, develop spiritually and make a meaningful
            difference.
          </p>

          <div className="ministries-hero__actions">
            <a href="#ministry-list" className="btn btn-primary">
              Explore Ministries
              <ArrowRight size={18} />
            </a>

            <Link to="/contact" className="btn btn-outline">
              Speak With Us
            </Link>
          </div>
        </div>
      </section>

      <section className="section ministries-intro">
        <div className="container ministries-intro__grid">
          <div className="ministries-intro__content">
            <span className="section-label">There Is A Place For You</span>

            <h2 className="section-title">
              Ministry is where faith becomes practical.
            </h2>

            <p>
              At Destiny International Church, ministry is not limited to church
              leaders. Every believer has gifts, experiences and abilities that
              can be used to serve others.
            </p>

            <p>
              Whether you want to support children, join the worship team, grow
              through Bible study, participate in outreach or build
              relationships with people in your stage of life, there is a
              ministry for you.
            </p>

            <div className="ministries-intro__points">
              <div>
                <CheckCircle2 size={20} />
                <span>Grow spiritually through practical involvement</span>
              </div>

              <div>
                <CheckCircle2 size={20} />
                <span>Build meaningful relationships with others</span>
              </div>

              <div>
                <CheckCircle2 size={20} />
                <span>Use your gifts to serve the church and community</span>
              </div>
            </div>
          </div>

          <div className="ministries-intro__media">
            <img
              src="/images/ministries-intro.png"
              alt="Church members serving together"
            />

            <div className="ministries-intro__stat">
              <strong>8+</strong>
              <span>Active ministry groups</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section-light ministries-list"
        id="ministry-list"
      >
        <div className="container">
          <div className="ministries-heading">
            <div>
              <span className="section-label">Explore Our Ministries</span>

              <h2 className="section-title">
                Connect with a ministry that fits your journey.
              </h2>
            </div>

            <p className="section-description">
              Each ministry provides a distinct opportunity for fellowship,
              spiritual development and service.
            </p>
          </div>

          <div className="ministries-grid">
            {ministries.map((ministry) => {
              const Icon = ministry.icon;

              return (
                <article className="ministry-detail-card" key={ministry.id}>
                  <div className="ministry-detail-card__image">
                    <img src={ministry.image} alt={ministry.title} />

                    <div className="ministry-detail-card__icon">
                      <Icon size={26} />
                    </div>
                  </div>

                  <div className="ministry-detail-card__content">
                    <span className="ministry-detail-card__category">
                      {ministry.category}
                    </span>

                    <h3>{ministry.title}</h3>

                    <p>{ministry.description}</p>

                    <div className="ministry-detail-card__meta">
                      <div>
                        <Clock3 size={17} />
                        <span>{ministry.schedule}</span>
                      </div>

                      <div>
                        <MapPin size={17} />
                        <span>{ministry.location}</span>
                      </div>
                    </div>

                    <Link to="/contact">
                      Join This Ministry
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section ministries-featured">
        <div className="container ministries-featured__grid">
          <div className="ministries-featured__media">
            <img
              src="/images/ministry-featured.png"
              alt="Church community outreach activity"
            />

            <div className="ministries-featured__badge">
              <Globe2 size={24} />
              <span>Serving beyond the church walls</span>
            </div>
          </div>

          <div className="ministries-featured__content">
            <span className="section-label">Featured Ministry</span>

            <h2 className="section-title">
              Community outreach that creates lasting impact.
            </h2>

            <p>
              Our Community Outreach Ministry works with individuals, families,
              schools and local organisations to respond to practical needs and
              share the love of Christ.
            </p>

            <p>
              Activities may include health screening, educational support,
              food donations, evangelism, youth development and assistance for
              vulnerable families.
            </p>

            <div className="ministries-featured__details">
              <div>
                <CalendarDays size={21} />

                <div>
                  <strong>Regular outreach activities</strong>
                  <span>Organised throughout the year</span>
                </div>
              </div>

              <div>
                <HeartHandshake size={21} />

                <div>
                  <strong>Open to volunteers</strong>
                  <span>Individuals and families can participate</span>
                </div>
              </div>
            </div>

            <Link to="/contact" className="btn btn-primary">
              Become a Volunteer
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-light ministries-steps">
        <div className="container">
          <div className="ministries-heading ministries-heading--center">
            <span className="section-label">How To Get Involved</span>

            <h2 className="section-title">
              Your journey into ministry can start today.
            </h2>

            <p className="section-description">
              You do not need to have everything figured out before taking your
              first step.
            </p>
          </div>

          <div className="ministries-steps__grid">
            {involvementSteps.map((step) => (
              <article className="ministry-step-card" key={step.number}>
                <span>{step.number}</span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ministries-leaders">
        <div className="container ministries-leaders__grid">
          <div className="ministries-leaders__content">
            <span className="section-label section-label--light">
              Ministry Leadership
            </span>

            <h2>Are you called to lead or support a ministry?</h2>

            <p>
              We are always interested in people who are willing to serve,
              mentor others, organise activities and help ministries grow
              effectively.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Speak With a Leader
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="ministries-leaders__features">
            <div>
              <UserRound size={24} />

              <div>
                <h3>Leadership development</h3>
                <p>
                  Receive guidance and support as you grow in ministry
                  responsibility.
                </p>
              </div>
            </div>

            <div>
              <BookOpen size={24} />

              <div>
                <h3>Biblical foundation</h3>
                <p>
                  Ministry leadership is grounded in Scripture, character and
                  faithful service.
                </p>
              </div>
            </div>

            <div>
              <Users size={24} />

              <div>
                <h3>Team collaboration</h3>
                <p>
                  Work with others to plan activities, support members and
                  achieve ministry goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ministries-cta">
        <div className="ministries-cta__overlay" />

        <div className="container ministries-cta__content">
          <span>Your gifts can make a difference.</span>

          <h2>Take the next step and become part of a ministry.</h2>

          <p>
            Connect with a ministry leader, attend an upcoming meeting or let us
            help you find the right place to serve.
          </p>

          <div className="ministries-cta__actions">
            <Link to="/contact" className="btn btn-primary">
              Get Involved
              <ArrowRight size={18} />
            </Link>

            <Link to="/events" className="btn btn-outline">
              View Upcoming Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Ministries;