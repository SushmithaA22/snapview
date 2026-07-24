import React from "react";
import "./PhotoModal.css";

export default function PhotoModal({
  photo,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  if (!photo) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <img src={photo.src} alt={photo.name} className="modal-img" />
        <div className="modal-info">
          <div>
            <strong>Name:</strong> {photo.name}
          </div>
          <div>
            <strong>Date:</strong> {photo.date}
          </div>
          <div>
            <strong>Size:</strong> {photo.size}
          </div>
        </div>
        <div className="modal-nav">
          <button onClick={onPrev} disabled={!hasPrev}>
            &lt; Prev
          </button>
          <button onClick={onNext} disabled={!hasNext}>
            Next &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
