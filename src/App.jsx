import React, { useState } from "react";
import Gallery from "./Gallery";
import PhotoModal from "./PhotoModal";
import "./App.css";

// Example photo data (replace with your own images in public/assets or src/assets)
const photos = [
  {
    name: "Beach Sunset",
    date: "2023-07-15",
    size: "2.1 MB",
    src: "/src/assets/react.svg" // Replace with your own images
  },
  {
    name: "Mountain View",
    date: "2023-06-10",
    size: "1.8 MB",
    src: "/public/vite.svg"
  },
  {
    name: "City Lights",
    date: "2023-05-22",
    size: "2.5 MB",
    src: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Forest Path",
    date: "2023-04-18",
    size: "1.9 MB",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
  }
];

function App() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const openModal = idx => setSelectedIdx(idx);
  const closeModal = () => setSelectedIdx(null);
  const showPrev = () => setSelectedIdx(idx => (idx > 0 ? idx - 1 : idx));
  const showNext = () => setSelectedIdx(idx => (idx < photos.length - 1 ? idx + 1 : idx));

  return (
    <div className="App">
      <h1>Photo Gallery</h1>
      <Gallery photos={photos} onPhotoClick={openModal} />
      <PhotoModal
        photo={selectedIdx !== null ? photos[selectedIdx] : null}
        onClose={closeModal}
        onPrev={showPrev}
        onNext={showNext}
        hasPrev={selectedIdx > 0}
        hasNext={selectedIdx < photos.length - 1}
      />
    </div>
  );
}

export default App;
