import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Church,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

import "../styles/about.css";

const values = [
  {
    id: 1,
    title: "Faith",
    description:
      "We trust God, follow His Word and depend on Him in every area of life.",
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Love",
    description:
      "We demonstrate the love of Christ through compassion, care and service.",
    icon: HeartHandshake,
  },
  {
    id: 3,
    title: "Integrity",
    description:
      "We seek to live honestly, responsibly and consistently with biblical truth.",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Excellence",
    description:
      "We serve God faithfully and give our best in worship, ministry and leadership.",
    icon: Sparkles,
  },
];

const timeline = [
  {
    year: "2006",
    title: "The Church Was Founded",
    description:
      "Destiny International Church began as a small fellowship with a shared passion for prayer, worship and discipleship.",
  },
  {
    year: "2011",
    title: "A Permanent Worship Centre",
    description:
      "The church moved into a permanent worship location to support its growing congregation and ministries.",
  },
  {
    year: "2016",
    title: "Ministries Expanded",
    description:
      "Children, youth, family, prayer and community outreach ministries were strengthened and expanded.",
  },
  {
    year: "2021",
    title: "Community Impact Grew",
    description:
      "The church increased its support for families, schools and community development initiatives.",
  },
  {
    year: "Today",
    title: "A Growing Church Family",
    description:
      "We continue to welcome people from different backgrounds to worship, grow, serve and experience God together.",
  },
];

const leaders = [
  {
    id: 1,
    name: "Pastor Daniel Mensah",
    role: "Senior Pastor",
    image: "/images/pastor1.png",
  },
  {
    id: 2,
    name: "Pastor Esther Mensah",
    role: "Associate Pastor",
    image: "/images/pastor2.png",
  },
  {
    id: 3,
    name: "Elder Michael Owusu",
    role: "Church Elder",
    image: "/images/elder1.png",
  },
];

const beliefs = [
  {
    id: 1,
    title: "The Bible",
    description:
      "We believe the Bible is the inspired Word of God and the foundation for faith and Christian living.",
  },
  {
    id: 2,
    title: "Jesus Christ",
    description:
      "We believe Jesus Christ is the Son of God, the Saviour of the world and the only way to salvation.",
  },
  {
    id: 3,
    title: "Salvation",
    description:
      "We believe salvation is received by grace through faith in Jesus Christ.",
  },
  {
    id: 4,
    title: "The Holy Spirit",
    description:
      "We believe the Holy Spirit empowers believers to live faithfully, serve effectively and grow spiritually.",
  },
  {
    id: 5,
    title: "Prayer",
    description:
      "We believe prayer is essential to our relationship with God and the life of the church.",
  },
  {
    id: 6,
    title: "The Church",
    description:
      "We believe the church is a family of believers called to worship, disciple, serve and share the Gospel.",
  },
];

const visitReasons = [
  {
    id: 1,
    title: "Warm Community",
    description:
      "You will meet welcoming people who are ready to help you feel at home.",
    icon: Users,
  },
  {
    id: 2,
    title: "Biblical Teaching",
    description:
      "Our messages are practical, Christ-centred and grounded in Scripture.",
    icon: BookOpen,
  },
  {
    id: 3,
    title: "Meaningful Worship",
    description:
      "Our services create space for prayer, praise, reflection and spiritual renewal.",
    icon: Church,
  },
  {
    id: 4,
    title: "A Place for Everyone",
    description:
      "Children, young people, adults and families can find opportunities to connect and grow.",
    icon: HeartHandshake,
  },
];

function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero__overlay" />

        <div className="container about-hero__content">
          <span>About Destiny International Church</span>

          <h1>
            Growing in Christ.
            <br />
            Loving people.
            <br />
            Serving our community.
          </h1>

          <p>
            We are a Christ-centred church committed to helping people discover
            faith, grow in purpose and experience genuine community.
          </p>

          <div className="about-hero__actions">
            <Link to="/contact" className="btn btn-primary">
              Plan Your Visit
              <ArrowRight size={18} />
            </Link>

            <Link to="/ministries" className="btn btn-outline">
              Explore Ministries
            </Link>
          </div>
        </div>
      </section>

      <section className="section about-intro">
        <div className="container about-intro__grid">
          <div className="about-intro__media">
            <img
              src="/images/about-church.png"
              alt="Members of Grace Community Church worshipping together"
            />

            <div className="about-intro__location">
              <MapPin size={23} />

              <div>
                <strong>Located in Accra</strong>
                <span>A church family serving Ghana and beyond</span>
              </div>
            </div>
          </div>

          <div className="about-intro__content">
            <span className="section-label">Who We Are</span>

            <h2 className="section-title">
              A church where faith becomes a way of life.
            </h2>

            <p>
              Grace Community Church exists to glorify God, equip believers and
              reach people with the transforming message of Jesus Christ.
            </p>

            <p>
              We are passionate about worship, biblical teaching, discipleship,
              prayer, strong families, missions and practical service to our
              community.
            </p>

            <p>
              Our church welcomes people from every background. Whether you are
              beginning your faith journey or have followed Christ for many
              years, you can find a place to belong and grow.
            </p>

            <div className="about-intro__points">
              <div>
                <CheckCircle2 size={20} />
                <span>Christ-centred worship and teaching</span>
              </div>

              <div>
                <CheckCircle2 size={20} />
                <span>Strong relationships and genuine fellowship</span>
              </div>

              <div>
                <CheckCircle2 size={20} />
                <span>Practical service and community impact</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-light about-purpose">
        <div className="container">
          <div className="about-heading about-heading--center">
            <span className="section-label">Our Purpose</span>

            <h2 className="section-title">
              Guided by a clear mission, vision and values.
            </h2>

            <p className="section-description">
              Everything we do is shaped by our commitment to Jesus Christ,
              biblical truth and the spiritual growth of people.
            </p>
          </div>

          <div className="about-purpose__top">
            <article className="purpose-card purpose-card--featured">
              <div className="purpose-card__icon">
                <Target size={29} />
              </div>

              <span>Our Mission</span>

              <h3>
                To make disciples, love people and transform communities through
                Jesus Christ.
              </h3>

              <p>
                We help people encounter God, understand Scripture, develop
                their gifts and live out their faith through practical service.
              </p>
            </article>

            <article className="purpose-card">
              <div className="purpose-card__icon">
                <Lightbulb size={29} />
              </div>

              <span>Our Vision</span>

              <h3>
                To become a thriving Christ-centred church impacting
                generations.
              </h3>

              <p>
                We envision a growing church that equips families, develops
                leaders and carries the hope of Christ into every community.
              </p>
            </article>
          </div>

          <div className="about-values">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className="value-card" key={value.id}>
                  <div className="value-card__icon">
                    <Icon size={24} />
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section about-story">
        <div className="container about-story__grid">
          <div className="about-story__content">
            <span className="section-label">Our Story</span>

            <h2 className="section-title">
              A journey of faith, growth and service.
            </h2>

            <p>
              Our story began with a small group of believers who shared a
              desire to build a church grounded in prayer, Scripture and genuine
              community.
            </p>

            <p>
              Through God’s faithfulness, the church has grown into a diverse
              family serving people through worship, discipleship, outreach and
              community development.
            </p>

            <img
              src="/images/church-history.jpg"
              alt="Grace Community Church congregation"
            />
          </div>

          <div className="about-timeline">
            {timeline.map((item) => (
              <article className="timeline-item" key={item.year}>
                <div className="timeline-item__marker">
                  <span />
                </div>

                <div className="timeline-item__content">
                  <span>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light about-leadership">
        <div className="container">
          <div className="about-heading">
            <div>
              <span className="section-label">Our Leadership</span>

              <h2 className="section-title">
                Servant leaders committed to people and purpose.
              </h2>
            </div>

            <p className="section-description">
              Our leaders serve with humility, biblical conviction and a
              commitment to helping every person grow in faith.
            </p>
          </div>

          <div className="about-leadership__grid">
            {leaders.map((leader) => (
              <article className="leader-card" key={leader.id}>
                <div className="leader-card__image">
                  <img src={leader.image} alt={leader.name} />
                </div>

                <div className="leader-card__content">
                  <span>{leader.role}</span>
                  <h3>{leader.name}</h3>
                  <p>
                    Committed to spiritual leadership, biblical teaching and
                    serving the church community.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-beliefs">
        <div className="container">
          <div className="about-heading about-heading--center">
            <span className="section-label">What We Believe</span>

            <h2 className="section-title">
              Biblical truth is the foundation of our faith.
            </h2>

            <p className="section-description">
              Our beliefs shape how we worship, how we serve and how we live as
              followers of Jesus Christ.
            </p>
          </div>

          <div className="about-beliefs__grid">
            {beliefs.map((belief, index) => (
              <article className="belief-card" key={belief.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{belief.title}</h3>
                <p>{belief.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-light about-visit">
        <div className="container">
          <div className="about-heading about-heading--center">
            <span className="section-label">Why Visit Us?</span>

            <h2 className="section-title">
              You can expect a welcoming and meaningful experience.
            </h2>
          </div>

          <div className="about-visit__grid">
            {visitReasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <article className="visit-card" key={reason.id}>
                  <div className="visit-card__icon">
                    <Icon size={27} />
                  </div>

                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="about-cta__overlay" />

        <div className="container about-cta__content">
          <span>There is a place for you here.</span>

          <h2>We would love to welcome you this Sunday.</h2>

          <p>
            Come and experience uplifting worship, biblical teaching and a
            church family ready to receive you.
          </p>

          <div className="about-cta__actions">
            <Link to="/contact" className="btn btn-primary">
              Plan Your Visit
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

export default About;