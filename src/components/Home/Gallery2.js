import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-modal';
import './App.css';
import Footer from './Footer';

Modal.setAppElement('#root'); // For accessibility

const Gallery2 = () => {
  const [activeForm, setActiveForm] = useState('Wedding Events');
  const [images, setImages] = useState([]);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const API_URL = 'https://cocoback-6.onrender.com/api/gallery';

  // Fetch images based on the active form (category)
  const fetchImages = async () => {
    try {
      const response = await axios.get(`${API_URL}/search`, { params: { name: activeForm } });
      console.log('Response Data:', response.data); // For debugging purposes

      if (response.data && Array.isArray(response.data.images)) {
        setImages(response.data.images);
      } else {
        console.error('Unexpected response format:', response.data);
        setImages([]);
      }
    } catch (error) {
      console.error('Error fetching gallery images:', error);
    }
  };

  useEffect(() => {
    fetchImages();

    // Ping backend every 5 minutes to keep it active
    const intervalId = setInterval(() => {
      axios.get(API_URL)
        .catch(error => console.error('Ping failed:', error));
    }, 300000); // 5 minutes in milliseconds

    return () => clearInterval(intervalId); // Cleanup on component unmount
  }, []);

  useEffect(() => {
    fetchImages();
  }, [activeForm]);

  const openModal = (index) => {
    setCurrentImageIndex(index);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + images.length) % images.length);
  };

  return (
    <div>
      <div className="full-gallery-heading1">
        <h1>Our Gallery</h1>
        <p>
          Explore our gallery collection, capturing the happiest moments in our customers' lives.
        </p>
      </div>

      <div className="full-gallery-container">
        <div className="galleries-container">
          <div className="galleries-button-group">
            {['Wedding Events', 'Special Events', 'Day Outing', 'Pre Shoot', 'Food', 'Property'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveForm(category)}
                className={`galleries-form-toggle-button ${activeForm === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="galleries-images">
            {images.length > 0 ? (
              <ul className="image-grid">
                {images.map((imageData, index) => {
                  // Check if imageData is a URL or base64
                  const isBase64 = imageData.startsWith('data:image');
                  const imgSrc = isBase64 ? imageData : `data:image/jpeg;base64,${imageData}`;

                  return (
                    <li key={index} className="galleries-image-item" onClick={() => openModal(index)}>
                      <img
                        src={imgSrc}
                        alt={`Gallery Image ${index + 1}`}
                        className="galleries-image"
                      />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p>No images available for {activeForm}</p>
            )}
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="Image Modal"
        className="modal"
        overlayClassName="overlay"
      >
        <button onClick={closeModal} className="close-button">Close</button>
        <button onClick={prevImage} className="arrow-button left-arrow">←</button>
        <img src={images[currentImageIndex]} alt={`Current Image`} className="modal-image" />
        <button onClick={nextImage} className="arrow-button right-arrow">→</button>
      </Modal>

      <Footer />
    </div>
  );
};

export default Gallery2;
