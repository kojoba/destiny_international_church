import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Headphones,
  Play,
  Search,
  UserRound,
  Video,
} from "lucide-react";

import "../styles/sermons.css";

const sermons = [
  {
    id: 1,
    title: "Walking by Faith in Uncertain Times",
    speaker: "Pastor Daniel Mensah",
    date: "August 11, 2026",
    duration: "42 minutes",
    category: "Faith",
    scripture: "Hebrews 11:1–6",
    description:
      "Discover how trusting God can provide direction, courage and peace when the future is uncertain.",
    image: "/images/sermon-faith.png",
    type: "video",
  },
  {
    id: 2,
    title: "The Power of Persistent Prayer",
    speaker: "Pastor Esther Mensah",
    date: "August 4, 2026",
    duration: "38 minutes",
    category: "Prayer",
    scripture: "Luke 18:1–8",
    description:
      "Learn why believers should continue praying with faith, patience and confidence in God.",
    image: "/images/sermon-prayer.png",
    type: "audio",
  },
  {
    id: 3,
    title: "Living a Life of Purpose",
    speaker: "Pastor Daniel Mensah",
    date: "July 28, 2026",
    duration: "45 minutes",
    category: "Purpose",
    scripture: "Ephesians 2:10",
    description:
      "Understand how God has created and equipped every believer for meaningful work and service.",
    image: "/images/sermon-purpose.png",
    type: "video",
  },
  {
    id: 4,
    title: "Building Strong Christian Families",
    speaker: "Pastor Esther Mensah",
    date: "July 21, 2026",
    duration: "40 minutes",
    category: "Family",
    scripture: "Joshua 24:15",
    description:
      "Practical biblical principles for developing healthy, loving and Christ-centred families.",
    image: "/images/sermon-family.png",
    type: "video",
  },
  {
    id: 5,
    title: "Grace That Transforms",
    speaker: "Elder Michael Owusu",
    date: "July 14, 2026",
    duration: "35 minutes",
    category: "Grace",
    scripture: "Titus 2:11–14",
    description:
      "Explore how the grace of God saves, restores and empowers believers to live differently.",
    image: "/images/sermon-grace.png",
    type: "audio",
  },
  {
    id: 6,
    title: "Serving With the Right Heart",
    speaker: "Pastor Daniel Mensah",
    date: "July 7, 2026",
    duration: "41 minutes",
    category: "Service",
    scripture: "Colossians 3:23–24",
    description:
      "Learn how humility, faithfulness and love should shape the way Christians serve God and others.",
    image: "/images/sermon-service.png",
    type: "video",
  },
];

const categories = [
  "All",
  "Faith",
  "Prayer",
  "Purpose",
  "Family",
  "Grace",
  "Service",
];

const series = [
  {
    id: 1,
    title: "Foundations of Faith",
    messages: 6,
    image: "/images/series-faith.png",
    description:
      "A practical series exploring salvation, prayer, Scripture, worship and Christian growth.",
  },
  {
    id: 2,
    title: "Stronger Families",
    messages: 5,
    image: "/images/series-family.png",
    description:
      "Biblical guidance for marriage, parenting, communication and building healthy relationships.",
  },
  {
    id: 3,
    title: "Living With Purpose",
    messages: 4,
    image: "/images/series-purpose.png",
    description:
      "Discover your calling, develop your gifts and live faithfully in every area of life.",
  },
];

function Sermons() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSermons = useMemo(() => {
    return sermons.filter((sermon) => {
      const matchesCategory =
        selectedCategory === "All" ||
        sermon.category === selectedCategory;

      const searchableText = `
        ${sermon.title}
        ${sermon.speaker}
        ${sermon.category}
        ${sermon.scripture}
      `.toLowerCase();

      const matchesSearch = searchableText.includes(
        searchTerm.toLowerCase().trim(),
      );

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <>
      <section className="sermons-hero">
        <div className="sermons-hero__overlay" />

        <div className="container sermons-hero__content">
          <span>Messages That Build Faith</span>

          <h1>
            Biblical teaching for
            <br />
            everyday life.
          </h1>

          <p>
            Watch and listen to practical Christ-centred messages designed to
            strengthen your faith, deepen your understanding and help you live
            with purpose.
          </p>

          <a href="#latest-sermons" className="btn btn-primary">
            Browse Sermons
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="section sermons-featured">
        <div className="container sermons-featured__grid">
          <div className="sermons-featured__media">
            <img
              src="/images/featured-sermon.png"
              alt="Pastor preaching during a church service"
            />

            <button
              type="button"
              className="sermons-featured__play"
              aria-label="Play featured sermon"
            >
              <Play size={30} fill="currentColor" />
            </button>

            <span className="sermons-featured__badge">
              Featured Message
            </span>
          </div>

          <div className="sermons-featured__content">
            <span className="section-label">Latest Sermon</span>

            <h2 className="section-title">
              Walking by faith in uncertain times.
            </h2>

            <div className="sermons-featured__meta">
              <span>
                <UserRound size={17} />
                Pastor Daniel Mensah
              </span>

              <span>
                <CalendarDays size={17} />
                August 11, 2026
              </span>

              <span>
                <Clock3 size={17} />
                42 minutes
              </span>
            </div>

            <p>
              Faith does not mean ignoring reality. It means trusting that God
              remains faithful even when circumstances are difficult or the
              future is unclear.
            </p>

            <div className="sermons-featured__scripture">
              <BookOpen size={21} />

              <div>
                <span>Scripture Reference</span>
                <strong>Hebrews 11:1–6</strong>
              </div>
            </div>

            <div className="sermons-featured__actions">
              <button type="button" className="btn btn-primary">
                <Play size={17} fill="currentColor" />
                Watch Sermon
              </button>

              <button type="button" className="sermons-audio-button">
                <Headphones size={18} />
                Listen to Audio
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section-light sermons-library"
        id="latest-sermons"
      >
        <div className="container">
          <div className="sermons-heading">
            <div>
              <span className="section-label">Sermon Library</span>

              <h2 className="section-title">
                Explore recent messages.
              </h2>
            </div>

            <p className="section-description">
              Search by topic, speaker or Scripture reference, or filter the
              messages by category.
            </p>
          </div>

          <div className="sermons-toolbar">
            <div className="sermons-search">
              <Search size={20} />

              <input
                type="search"
                placeholder="Search sermons..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search sermons"
              />
            </div>

            <div className="sermons-filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    selectedCategory === category
                      ? "sermons-filter sermons-filter--active"
                      : "sermons-filter"
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredSermons.length > 0 ? (
            <div className="sermons-grid">
              {filteredSermons.map((sermon) => (
                <article className="sermon-card" key={sermon.id}>
                  <div className="sermon-card__image">
                    <img src={sermon.image} alt={sermon.title} />

                    <button
                      type="button"
                      className="sermon-card__play"
                      aria-label={`Play ${sermon.title}`}
                    >
                      {sermon.type === "video" ? (
                        <Play size={23} fill="currentColor" />
                      ) : (
                        <Headphones size={23} />
                      )}
                    </button>

                    <span className="sermon-card__type">
                      {sermon.type === "video" ? (
                        <>
                          <Video size={14} />
                          Video
                        </>
                      ) : (
                        <>
                          <Headphones size={14} />
                          Audio
                        </>
                      )}
                    </span>
                  </div>

                  <div className="sermon-card__content">
                    <span className="sermon-card__category">
                      {sermon.category}
                    </span>

                    <h3>{sermon.title}</h3>

                    <p>{sermon.description}</p>

                    <div className="sermon-card__scripture">
                      <BookOpen size={16} />
                      <span>{sermon.scripture}</span>
                    </div>

                    <div className="sermon-card__meta">
                      <span>
                        <UserRound size={15} />
                        {sermon.speaker}
                      </span>

                      <span>
                        <Clock3 size={15} />
                        {sermon.duration}
                      </span>
                    </div>

                    <div className="sermon-card__footer">
                      <span>{sermon.date}</span>

                      <button type="button">
                        Play Message
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="sermons-empty">
              <Search size={32} />

              <h3>No sermons found</h3>

              <p>
                Try changing the selected category or using a different search
                term.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchTerm("");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section sermon-series">
        <div className="container">
          <div className="sermons-heading">
            <div>
              <span className="section-label">Message Series</span>

              <h2 className="section-title">
                Go deeper with complete sermon series.
              </h2>
            </div>

            <p className="section-description">
              Follow structured teachings that explore important biblical and
              practical topics over several messages.
            </p>
          </div>

          <div className="sermon-series__grid">
            {series.map((item) => (
              <article className="series-card" key={item.id}>
                <div className="series-card__image">
                  <img src={item.image} alt={item.title} />

                  <span>{item.messages} Messages</span>
                </div>

                <div className="series-card__content">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <button type="button">
                    Explore Series
                    <ArrowRight size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sermons-podcast">
        <div className="container sermons-podcast__grid">
          <div className="sermons-podcast__icon">
            <Headphones size={54} />
          </div>

          <div className="sermons-podcast__content">
            <span>Listen Wherever You Are</span>

            <h2>Take the message with you throughout the week.</h2>

            <p>
              Listen to recent sermons while travelling, working or spending
              time in personal reflection.
            </p>
          </div>

          <button type="button" className="btn btn-primary">
            Browse Audio Messages
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="sermons-cta">
        <div className="sermons-cta__overlay" />

        <div className="container sermons-cta__content">
          <span>Join Us In Person</span>

          <h2>Experience worship and biblical teaching with us this Sunday.</h2>

          <p>
            We would be glad to welcome you, answer your questions and help you
            feel at home.
          </p>

          <div className="sermons-cta__actions">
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

export default Sermons;