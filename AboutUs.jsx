import React from 'react';

function AboutUs() {
  return (
    <div className="about-us-container">
      <h1 className="about-title">🌿 About Paradise Nursery</h1>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded with a passion for bringing nature closer to people, Paradise Nursery
            has been a trusted source of premium houseplants for over a decade. What started
            as a small backyard nursery has grown into a beloved online destination for plant
            enthusiasts across the country.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            At Paradise Nursery, our mission is to make it easy and enjoyable for everyone to
            bring the beauty and benefits of plants into their homes. We believe that every space
            deserves a touch of green, and every person deserves the joy that comes from nurturing
            a living plant.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <p>
            We specialize in three categories of houseplants carefully curated for your home:
          </p>
          <ul>
            <li><strong>Air Purifying Plants</strong> — Improve your indoor air quality naturally with plants like Snake Plants, Spider Plants, and Peace Lilies.</li>
            <li><strong>Aromatic Fragrant Plants</strong> — Fill your home with delightful scents from Lavender, Jasmine, Rosemary, and more.</li>
            <li><strong>Insect Repellent Plants</strong> — Keep pests away naturally with Citronella, Basil, Marigolds, and other repellent varieties.</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Our Commitment</h2>
          <p>
            Every plant in our collection is hand-selected for quality and health. We provide
            detailed care instructions with each purchase and our customer support team is
            always ready to help you keep your plants thriving. We are committed to sustainable
            practices and eco-friendly packaging.
          </p>
        </div>

        <div className="about-section">
          <h2>Contact Us</h2>
          <p>
            Have questions or need help choosing the perfect plant? Reach out to us at{' '}
            <strong>contact@paradisenursery.com</strong> or call us at <strong>(555) 123-4567</strong>.
            We'd love to hear from you!
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
