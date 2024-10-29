import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Modal from 'react-modal';
import Footer from './Footer';

Modal.setAppElement('#root');

const Gallery2 = () => {
  const [activeForm, setActiveForm] = useState('Wedding Events');
  const [images, setImages] = useState([]);
  const API_URL = 'https://cocoback-6.onrender.com/api/gallery/gallery';

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(API_URL, { params: { name: activeForm } });
        console.log(response.data); // Debugging: Check the structure of response

        // Check if response.data.images is an array of base64 image strings
        if (Array.isArray(response.data.images)) {
          setImages(response.data.images);
        } else {
          console.error('Unexpected response format:', response.data);
          setImages([]); // Reset images if format is unexpected
        }
      } catch (error) {
        console.error('Error fetching gallery images:', error);
      }
    };

    fetchImages();

    // Set up periodic pinging every 5 minutes (300000 ms)
    const intervalId = setInterval(() => {
      axios.get(API_URL)
        .then(() => console.log('Ping successful'))
        .catch(error => console.error('Ping failed:', error));
    }, 300000); // Ping every 5 minutes

    return () => clearInterval(intervalId); // Cleanup interval on unmount
  }, [activeForm]);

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
            {['Wedding Events', 'Special Events', 'Day Outing', 'Pre Shoot', 'Food', 'Property'].map((form) => (
              <button
                key={form}
                onClick={() => setActiveForm(form)}
                className={`galleries-form-toggle-button ${activeForm === form ? 'active' : ''}`}
              >
                {form}
              </button>
            ))}
          </div>

          <div className="galleries-images">
            {images.length > 0 ? (
              <ul className="galleries-image-list">
                {images.map((imageData, index) => (
                  <li key={index} className="galleries-image">
                    <img
                      src={`data:image/jpeg;base64,${imageData}`} // Assuming imageData is just the base64 string
                      alt={`Gallery image for ${activeForm} ${index + 1}`} // Descriptive alt text for accessibility
                      className="galleries-image"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p>No images available for {activeForm}</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery2;
