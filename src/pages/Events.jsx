import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  Ticket,
  Users,
} from "lucide-react";

import "../styles/events.css";

const events = [
  {
    id: 1,
    title: "Annual Youth Conference",
    category: "Youth",
    day: "18",
    month: "AUG",
    year: "2026",
    fullDate: "August 18, 2026",
    time: "9:00 AM – 4:00 PM",
    location: "Main Church Auditorium",
    description:
      "A full-day gathering designed to inspire young people through worship, practical teaching, mentorship and fellowship.",
    image: "/images/event-youth-conference.png",
    featured: true,
  },
  {
    id: 2,
    title: "Community Health Outreach",
    category: "Outreach",
    day: "24",
    month: "AUG",
    year: "2026",
    fullDate: "August 24, 2026",
    time: "8:30 AM – 2:00 PM",
    location: "Community Centre",
    description:
      "Free health screening, wellness education and practical support for families within the local community.",
    image: "/images/event-health-outreach.png",
  },
  {
    id: 3,
    title: "Thanksgiving Worship Service",
    category: "Worship",
    day: "01",
    month: "SEP",
    year: "2026",
    fullDate: "September 1, 2026",
    time: "10:00 AM – 12:30 PM",
    location: "Main Church Auditorium",
    description:
      "A special service of worship, gratitude, testimonies and reflection on God’s faithfulness.",
    image: "/images/event-thanksgiving.png",
  },
  {
    id: 4,
    title: "Marriage and Family Seminar",
    category: "Family",
    day: "07",
    month: "SEP",
    year: "2026",
    fullDate: "September 7, 2026",
    time: "10:00 AM – 3:00 PM",
    location: "Conference Hall",
    description:
      "Practical biblical guidance for couples, parents and families seeking stronger and healthier relationships.",
    image: "/images/event-family-seminar.png",
  },
  {
    id: 5,
    title: "Women of Grace Fellowship",
    category: "Women",
    day: "14",
    month: "SEP",
    year: "2026",
    fullDate: "September 14, 2026",
    time: "9:00 AM – 1:00 PM",
    location: "Main Church Auditorium",
    description:
      "A gathering for prayer, encouragement, mentorship, worship and meaningful conversations.",
    image: "/images/event-women-fellowship.png",
  },
  {
    id: 6,
    title: "Men’s Leadership Breakfast",
    category: "Men",
    day: "21",
    month: "SEP",
    year: "2026",
    fullDate: "September 21, 2026",
    time: "7:30 AM – 10:30 AM",
    location: "Church Conference Hall",
    description:
      "A practical leadership session for men focused on faith, family, responsibility and professional growth.",
    image: "/images/event-men-breakfast.png",
  },
  {
    id: 7,
    title: "Children’s Bible Fun Day",
    category: "Children",
    day: "28",
    month: "SEP",
    year: "2026",
    fullDate: "September 28, 2026",
    time: "9:00 AM – 2:00 PM",
    location: "Children’s Ministry Hall",
    description:
      "An engaging day of Bible lessons, games, creative activities, music and fellowship for children.",
    image: "/images/event-children-day.png",
  },
  {
    id: 8,
    title: "Prayer and Worship Night",
    category: "Prayer",
    day: "04",
    month: "OCT",
    year: "2026",
    fullDate: "October 4, 2026",
    time: "6:00 PM – 9:00 PM",
    location: "Main Church Auditorium",
    description:
      "An evening dedicated to worship, intercession, Scripture and seeking God together.",
    image: "/images/event-prayer-night.png",
  },
];

const categories = [
  "All",
  "Youth",
  "Outreach",
  "Worship",
  "Family",
  "Women",
  "Men",
  "Children",
  "Prayer",
];

const schedule = [
  {
    date: "August 18",
    title: "Annual Youth Conference",
    time: "9:00 AM",
  },
  {
    date: "August 24",
    title: "Community Health Outreach",
    time: "8:30 AM",
  },
  {
    date: "September 1",
    title: "Thanksgiving Worship Service",
    time: "10:00 AM",
  },
  {
    date: "September 7",
    title: "Marriage and Family Seminar",
    time: "10:00 AM",
  },
  {
    date: "September 14",
    title: "Women of Grace Fellowship",
    time: "9:00 AM",
  },
];

function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesCategory =
        selectedCategory === "All" ||
        event.category === selectedCategory;

      const searchableText = `
        ${event.title}
        ${event.category}
        ${event.location}
        ${event.description}
      `.toLowerCase();

      const matchesSearch = searchableText.includes(
        searchTerm.trim().toLowerCase(),
      );

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const featuredEvent = events.find((event) => event.featured);

  return (
    <>
      <section className="events-hero">
        <div className="events-hero__overlay" />

        <div className="container events-hero__content">
          <span>Upcoming Church Events</span>

          <h1>
            Gather, grow and
            <br />
            experience community.
          </h1>

          <p>
            Discover worship services, conferences, outreach activities,
            fellowship programmes and opportunities to connect with others.
          </p>

          <a href="#upcoming-events" className="btn btn-primary">
            Explore Events
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {featuredEvent && (
        <section className="section events-featured">
          <div className="container events-featured__grid">
            <div className="events-featured__media">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
              />

              <span className="events-featured__badge">
                Featured Event
              </span>

              <div className="events-featured__date">
                <strong>{featuredEvent.day}</strong>
                <span>{featuredEvent.month}</span>
              </div>
            </div>

            <div className="events-featured__content">
              <span className="section-label">Featured Event</span>

              <h2 className="section-title">
                {featuredEvent.title}
              </h2>

              <p>{featuredEvent.description}</p>

              <div className="events-featured__details">
                <div>
                  <CalendarDays size={21} />

                  <span>
                    <strong>Date</strong>
                    {featuredEvent.fullDate}
                  </span>
                </div>

                <div>
                  <Clock3 size={21} />

                  <span>
                    <strong>Time</strong>
                    {featuredEvent.time}
                  </span>
                </div>

                <div>
                  <MapPin size={21} />

                  <span>
                    <strong>Location</strong>
                    {featuredEvent.location}
                  </span>
                </div>
              </div>

              <div className="events-featured__actions">
                <Link to="/contact" className="btn btn-primary">
                  Register for Event
                  <Ticket size={18} />
                </Link>

                <Link to="/contact" className="events-text-link">
                  Ask a Question
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section
        className="section section-light events-library"
        id="upcoming-events"
      >
        <div className="container">
          <div className="events-heading">
            <div>
              <span className="section-label">Upcoming Events</span>

              <h2 className="section-title">
                Find an event for you and your family.
              </h2>
            </div>

            <p className="section-description">
              Use the filters to explore events by ministry, audience or
              area of interest.
            </p>
          </div>

          <div className="events-toolbar">
            <div className="events-search">
              <Search size={20} />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search events..."
                aria-label="Search events"
              />
            </div>

            <div className="events-filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={
                    selectedCategory === category
                      ? "events-filter events-filter--active"
                      : "events-filter"
                  }
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="events-grid">
              {filteredEvents.map((event) => (
                <article className="event-card" key={event.id}>
                  <div className="event-card__image">
                    <img src={event.image} alt={event.title} />

                    <span className="event-card__category">
                      {event.category}
                    </span>

                    <div className="event-card__date">
                      <strong>{event.day}</strong>
                      <span>{event.month}</span>
                    </div>
                  </div>

                  <div className="event-card__content">
                    <span className="event-card__year">
                      {event.year}
                    </span>

                    <h3>{event.title}</h3>

                    <p>{event.description}</p>

                    <div className="event-card__meta">
                      <span>
                        <Clock3 size={16} />
                        {event.time}
                      </span>

                      <span>
                        <MapPin size={16} />
                        {event.location}
                      </span>
                    </div>

                    <div className="event-card__footer">
                      <Link to="/contact">
                        Event Details
                        <ArrowRight size={17} />
                      </Link>

                      <Link to="/contact" className="event-card__register">
                        Register
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="events-empty">
              <Search size={34} />

              <h3>No events found</h3>

              <p>
                Try using a different search term or selecting another
                category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section events-schedule">
        <div className="container events-schedule__grid">
          <div className="events-schedule__content">
            <span className="section-label">Church Calendar</span>

            <h2 className="section-title">
              Plan ahead and stay connected.
            </h2>

            <p>
              Our church calendar helps members and visitors keep track of
              key services, programmes and ministry activities.
            </p>

            <p>
              Event dates and times may occasionally change. Contact the
              church office before attending special programmes.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Contact Church Office
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="events-schedule__list">
            <div className="events-schedule__header">
              <div>
                <span>Upcoming Schedule</span>
                <h3>August – September 2026</h3>
              </div>

              <CalendarDays size={30} />
            </div>

            {schedule.map((item) => (
              <article
                className="events-schedule__row"
                key={`${item.date}-${item.title}`}
              >
                <div className="events-schedule__date">
                  {item.date}
                </div>

                <div>
                  <h4>{item.title}</h4>

                  <span>
                    <Clock3 size={15} />
                    {item.time}
                  </span>
                </div>

                <ArrowRight size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="events-volunteer">
        <div className="container events-volunteer__grid">
          <div className="events-volunteer__content">
            <span className="section-label section-label--light">
              Serve at an Event
            </span>

            <h2>
              Help us create welcoming and meaningful experiences.
            </h2>

            <p>
              Volunteers support event registration, hospitality, media,
              children’s activities, logistics, security and guest care.
            </p>

            <Link to="/contact" className="btn btn-primary">
              Become a Volunteer
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="events-volunteer__features">
            <article>
              <Users size={25} />

              <div>
                <h3>Hospitality and guest care</h3>
                <p>
                  Welcome visitors and help them navigate the event.
                </p>
              </div>
            </article>

            <article>
              <CalendarDays size={25} />

              <div>
                <h3>Planning and coordination</h3>
                <p>
                  Support schedules, registration and event logistics.
                </p>
              </div>
            </article>

            <article>
              <Ticket size={25} />

              <div>
                <h3>Registration support</h3>
                <p>
                  Assist attendees with check-in and event information.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="events-cta">
        <div className="events-cta__overlay" />

        <div className="container events-cta__content">
          <span>Join Our Next Gathering</span>

          <h2>
            There is always an opportunity to connect and grow.
          </h2>

          <p>
            Attend an upcoming event, invite someone along and become part of
            the Grace Community Church family.
          </p>

          <div className="events-cta__actions">
            <a href="#upcoming-events" className="btn btn-primary">
              View Upcoming Events
              <ArrowRight size={18} />
            </a>

            <Link to="/contact" className="btn btn-outline">
              Plan Your Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Events;