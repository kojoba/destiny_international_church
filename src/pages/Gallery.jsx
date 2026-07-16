import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  X,
} from "lucide-react";

import "../styles/gallery.css";

const galleryItems = [
  {
    id: 1,
    title: "Sunday Worship Service",
    category: "Worship",
    description:
      "A moment of praise and worship during our Sunday gathering.",
    image: "/images/gallery-worship-1.png",
  },
  {
    id: 2,
    title: "Youth Conference",
    category: "Youth",
    description:
      "Young people growing together through worship, teaching and fellowship.",
    image: "/images/gallery-youth-1.png",
  },
  {
    id: 3,
    title: "Community Health Outreach",
    category: "Outreach",
    description:
      "Volunteers serving families through a community health programme.",
    image: "/images/gallery-outreach-1.png",
  },
  {
    id: 4,
    title: "Children’s Bible Class",
    category: "Children",
    description:
      "Children learning biblical lessons through engaging activities.",
    image: "/images/gallery-children-1.png",
  },
  {
    id: 5,
    title: "Women’s Fellowship",
    category: "Fellowship",
    description:
      "Women gathering for prayer, encouragement and meaningful conversation.",
    image: "/images/gallery-fellowship-1.png",
  },
  {
    id: 6,
    title: "Choir Ministration",
    category: "Worship",
    description:
      "The worship team leading the church in praise.",
    image: "/images/gallery-worship-2.png",
  },
  {
    id: 7,
    title: "Youth Leadership Session",
    category: "Youth",
    description:
      "A practical leadership and mentorship session for young people.",
    image: "/images/gallery-youth-2.png",
  },
  {
    id: 8,
    title: "Food Donation Programme",
    category: "Outreach",
    description:
      "Church members supporting families through food donations.",
    image: "/images/gallery-outreach-2.png",
  },
  {
    id: 9,
    title: "Children’s Fun Day",
    category: "Children",
    description:
      "A joyful day of games, learning and fellowship for children.",
    image: "/images/gallery-children-2.png",
  },
  {
    id: 10,
    title: "Men’s Breakfast Meeting",
    category: "Fellowship",
    description:
      "Men connecting through faith, leadership and practical discussion.",
    image: "/images/gallery-fellowship-2.png",
  },
  {
    id: 11,
    title: "Prayer and Worship Night",
    category: "Prayer",
    description:
      "An evening dedicated to worship, prayer and spiritual renewal.",
    image: "/images/gallery-prayer-1.png",
  },
  {
    id: 12,
    title: "Church Anniversary Celebration",
    category: "Celebrations",
    description:
      "Celebrating God’s faithfulness and the growth of our church family.",
    image: "/images/gallery-celebration-1.png",
  },
];

const categories = [
  "All",
  "Worship",
  "Youth",
  "Outreach",
  "Children",
  "Fellowship",
  "Prayer",
  "Celebrations",
];

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const filteredGalleryItems = useMemo(() => {
    if (selectedCategory === "All") {
      return galleryItems;
    }

    return galleryItems.filter(
      (item) => item.category === selectedCategory,
    );
  }, [selectedCategory]);

  const selectedImage =
    selectedImageIndex !== null
      ? filteredGalleryItems[selectedImageIndex]
      : null;

  const openLightbox = (index) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const showPreviousImage = () => {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null) {
        return null;
      }

      return currentIndex === 0
        ? filteredGalleryItems.length - 1
        : currentIndex - 1;
    });
  };

  const showNextImage = () => {
    setSelectedImageIndex((currentIndex) => {
      if (currentIndex === null) {
        return null;
      }

      return currentIndex === filteredGalleryItems.length - 1
        ? 0
        : currentIndex + 1;
    });
  };

  useEffect(() => {
    if (selectedImageIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPreviousImage();
      }

      if (event.key === "ArrowRight") {
        showNextImage();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, filteredGalleryItems.length]);

  useEffect(() => {
    setSelectedImageIndex(null);
  }, [selectedCategory]);

  return (
    <>
      <section className="gallery-hero">
        <div className="gallery-hero__overlay" />

        <div className="container gallery-hero__content">
          <span>Church Life in Pictures</span>

          <h1>
            Moments of faith,
            <br />
            fellowship and service.
          </h1>

          <p>
            Explore memorable moments from our worship services, ministries,
            outreach programmes, events and church celebrations.
          </p>

          <a href="#gallery-grid" className="btn btn-primary">
            Explore Gallery
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="section gallery-intro">
        <div className="container gallery-intro__grid">
          <div className="gallery-intro__content">
            <span className="section-label">Our Church Family</span>

            <h2 className="section-title">
              Every image tells part of our story.
            </h2>

            <p>
              Our gallery captures the people, programmes and moments that make
              Grace Community Church a vibrant and welcoming family.
            </p>

            <p>
              From worship and prayer to outreach and fellowship, these images
              reflect our commitment to growing in faith and serving others.
            </p>

            <div className="gallery-intro__stats">
              <div>
                <strong>20+</strong>
                <span>Years of ministry</span>
              </div>

              <div>
                <strong>8+</strong>
                <span>Active ministries</span>
              </div>

              <div>
                <strong>100+</strong>
                <span>Community programmes</span>
              </div>
            </div>
          </div>

          <div className="gallery-intro__media">
            <img
              src="/images/gallery-intro.png"
              alt="Grace Community Church congregation"
            />

            <div className="gallery-intro__badge">
              <Camera size={24} />

              <span>Capturing moments that matter</span>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section section-light gallery-library"
        id="gallery-grid"
      >
        <div className="container">
          <div className="gallery-heading">
            <div>
              <span className="section-label">Photo Gallery</span>

              <h2 className="section-title">
                Explore life at Grace Community Church.
              </h2>
            </div>

            <p className="section-description">
              Filter the gallery by category and select any image to view it in
              full-screen mode.
            </p>
          </div>

          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "gallery-filter gallery-filter--active"
                    : "gallery-filter"
                }
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredGalleryItems.map((item, index) => (
              <article
                className={`gallery-card ${
                  index === 0 || index === 5
                    ? "gallery-card--large"
                    : ""
                }`}
                key={item.id}
              >
                <img src={item.image} alt={item.title} />

                <div className="gallery-card__overlay">
                  <div className="gallery-card__content">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`View ${item.title}`}
                  >
                    <Expand size={22} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-highlight">
        <div className="container gallery-highlight__grid">
          <div className="gallery-highlight__icon">
            <Images size={48} />
          </div>

          <div className="gallery-highlight__content">
            <span>Share Your Church Moments</span>

            <h2>Have a photo from one of our programmes?</h2>

            <p>
              Members can submit quality event and ministry photographs for
              possible inclusion in the church gallery.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Submit a Photo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="gallery-cta">
        <div className="gallery-cta__overlay" />

        <div className="container gallery-cta__content">
          <span>Experience It For Yourself</span>

          <h2>
            Join us and become part of the next chapter of our story.
          </h2>

          <p>
            We would be glad to welcome you to an upcoming service, ministry
            meeting or church event.
          </p>

          <div className="gallery-cta__actions">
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

      {selectedImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer for ${selectedImage.title}`}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={closeLightbox}
            aria-label="Close image viewer"
          >
            <X size={27} />
          </button>

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--previous"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousImage();
            }}
            aria-label="View previous image"
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="gallery-lightbox__content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="gallery-lightbox__image">
              <img src={selectedImage.image} alt={selectedImage.title} />
            </div>

            <div className="gallery-lightbox__details">
              <div>
                <span>{selectedImage.category}</span>
                <h3>{selectedImage.title}</h3>
                <p>{selectedImage.description}</p>
              </div>

              <div className="gallery-lightbox__counter">
                {selectedImageIndex + 1} / {filteredGalleryItems.length}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              showNextImage();
            }}
            aria-label="View next image"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </>
  );
}

export default Gallery;