import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Footer from './Footer';

const Gallery2 = () => {
  const [activeForm, setActiveForm] = useState('Wedding Events');
  const [images, setImages] = useState([]);
  const API_URL = 'https://cocobackendrender.onrender.com/api/gallery'; // Fixed API_URL

  // Fetch images based on the active form (category)
  const fetchImages = async () => {
    try {
      const response = await axios.get(API_URL, { params: { name: activeForm } }); // Send activeForm as a query parameter
      console.log('Response Data:', response.data); // Debugging API response

      if (response.data && Array.isArray(response.data.images)) {
        console.log('Image Data:', response.data.images); // Log images array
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
                  let imgSrc;

                  // Check if the image is already a valid URL or base64
                  if (imageData.startsWith('data:image') || imageData.startsWith('http')) {
                    imgSrc = imageData;
                  } else {
                    imgSrc = `data:image/jpeg;base64,${imageData}`;
                  }

                  return (
                    <li key={index} className="galleries-image-item">
                      <img src={imgSrc} alt={`Gallery Image ${index + 1}`} className="galleries-image" />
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
      <Footer />
    </div>
  );
};

export default Gallery2;
