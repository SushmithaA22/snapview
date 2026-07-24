import { useState } from "react";
import Gallery from "./Gallery";
import PhotoModal from "./PhotoModal";
import "./App.css";

const photos = [
  {
    name: "Beach Sunset",
    date: "2023-07-15",
    size: "2.1 MB",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Mountain View",
    date: "2023-06-10",
    size: "1.8 MB",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "City Lights",
    date: "2023-05-22",
    size: "2.5 MB",
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Forest Path",
    date: "2023-04-18",
    size: "1.9 MB",
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
  },
];

function App() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const openModal = (idx) => setSelectedIdx(idx);
  const closeModal = () => setSelectedIdx(null);
  const showPrev = () => setSelectedIdx((idx) => (idx > 0 ? idx - 1 : idx));
  const showNext = () =>
    setSelectedIdx((idx) => (idx < photos.length - 1 ? idx + 1 : idx));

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
