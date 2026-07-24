import React from "react";
import "./Gallery.css";

export default function Gallery({ photos, onPhotoClick }) {
  return (
    <div className="gallery-grid">
      {photos.map((photo, idx) => (
        <div
          key={photo.name}
          className="gallery-item"
          onClick={() => onPhotoClick(idx)}
        >
          <img src={photo.src} alt={photo.name} className="gallery-thumb" />
          <div className="gallery-caption">{photo.name}</div>
        </div>
      ))}
    </div>
  );
}
