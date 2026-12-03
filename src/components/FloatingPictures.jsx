import React from "react";
import artworkOne from "../img/1p.png";
import artworkTwo from "../img/2p.png";
import artworkFive from "../img/5p.png";
import artworkSix from "../img/6p.png";

const floatingArtworks = [
  {
    id: "art-1",
    image: artworkOne,
    className: "floating-art-tl",
    alt: "Decorative Artwork Top-Left"
  },
  {
    id: "art-2",
    image: artworkTwo,
    className: "floating-art-tr",
    alt: "Decorative Artwork Top-Right"
  },
  {
    id: "art-5",
    image: artworkFive,
    className: "floating-art-bl",
    alt: "Decorative Artwork Bottom-Left"
  },
  {
    id: "art-6",
    image: artworkSix,
    className: "floating-art-br",
    alt: "Decorative Artwork Bottom-Right"
  }
];

const FloatingPictures = () => (
  <div className="floating-pictures-stage" aria-hidden="true">
    {floatingArtworks.map((artwork, index) => (
      <div key={artwork.id} className={`floating-art-item ${artwork.className}`}>
        <div className="floating-art-reveal" style={{ "--art-reveal-delay": `${index * 140}ms` }}>
          <img
            className="floating-art-img"
            src={artwork.image}
            alt={artwork.alt}
            draggable="false"
          />
        </div>
      </div>
    ))}
  </div>
);

export default FloatingPictures;
