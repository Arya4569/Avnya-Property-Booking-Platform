import React, { useState } from "react";
import Modal from "./Modal";
import { assetUrl } from "../../utils/assetUrl";

const PropertyImg = ({ images = [] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className="property-img-container">
        <img
          src={assetUrl("/assets/image1.jpeg")}
          alt="Property"
          className="images"
          style={{ width: "100%", borderRadius: "12px", height: "380px", objectFit: "cover" }}
        />
      </div>
    );
  }

  const mainImage = assetUrl(images[0]?.url || "/assets/image1.jpeg");
  const displayImages = images.slice(1, 5);

  return (
    <>
      <div className="property-img-container">
        <div className="img-item main-img">
          <img
            src={mainImage}
            className="images"
            style={{
              borderTopLeftRadius: "12px",
              borderBottomLeftRadius: "12px",
            }}
            alt="Property Main"
          />
        </div>

        {displayImages.map((image, index) => (
          <div key={index} className="img-item">
            <img
              className="images"
              src={assetUrl(image.url || "/assets/image1.jpeg")}
              alt={`Property ${index + 2}`}
            />
          </div>
        ))}

        {images.length > 1 && (
          <button className="similar-photos" onClick={() => setIsModalOpen(true)}>
            <span className="material-symbols-outlined">photo_library</span>
            <span>View all photos</span>
          </button>
        )}
      </div>

      {isModalOpen && <Modal images={images} onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default PropertyImg;

