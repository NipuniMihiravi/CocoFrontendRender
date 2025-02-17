import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import './App.css'; // Import corresponding CSS for styling

const Service1 = () => {
  // Define the services and their corresponding images
  const services = [
    'Spend the Day - Morning',
    'Spend the Day - Evening',
    'Auvrudu Celebration',
    'Wedding Events Celebrations',
    'Birthday Party Celebrations',
    'Special Events Celebrations',
    'Co-operate Events',
    'Get To Gathers',
    'Photo Shoot',
    'Accommodation',
  ];

  // Define the images for each service
  const serviceImages = {
     'Spend the Day - Morning': '/images/pool.jpg',
        'Spend the Day - Evening': '/images/night.jpeg',
        'Auvrudu Celebration': '/images/soecial2.jpg',
        'Wedding Events Celebrations': '/images/pree1.jpeg',
        'Birthday Party Celebrations': '/images/weddd.jpeg',
        'Special Events Celebrations': '/images/pre1.jpeg',
        'Co-operate Events': '/images/company.jpg',
        'Get To Gathers': '/images/pacl7.jpeg',
        'Photo Shoot': '/images/room2.jpeg',
        'Accommodation': '/images/birth23.jpeg',
  };

  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  // Auto-change the service image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedServiceIndex((prevIndex) => (prevIndex + 1) % services.length);
    }, 3000); // 3000 ms = 3 seconds

    return () => clearInterval(interval);
  }, [services.length]);

  const selectedService = services[selectedServiceIndex];

  const navigate = useNavigate(); // Initialize useNavigate for navigation

  // Handle button click and navigate to different routes based on service clicked
  const handleRectangleClick = (service) => {
    if (service === 'Wedding Events Celebrations') {
      navigate('/Wedding'); // Navigate to Wedding page
    } else if (service === 'Spend the Day - Morning') {
      navigate('/Dayouting'); // Navigate to Day Outing page
      } else if (service === 'Spend the Day - Evening') {
            navigate('/dayouting'); // Navigate to Day Outing page
             } else if (service === 'Auvrudu Celebrations') {
                        navigate('/special'); // Navigate to Day Outing page
                        } else if (service === 'Special Events Celebrations') {
                                                navigate('/special'); // Navigate to Day Outing page
    } else if (service === 'Photo Shoot') {
      navigate('/Preshoot'); // Navigate to Pre Shooting page
    } else if (service === 'Birthday Events Celebrations') {
      navigate('/special'); // Navigate to Birthday Party Celebrations page
    } else if (service === 'Co-Operate Events') {
      navigate('/special'); // Navigate to Office Get Togethers page
      } else if (service === 'Get To Gathers') {
            navigate('/special'); // Navigate to Office Get Togethers page
    } else if (service === 'Accommodation') {
      navigate('/Accommodation'); // Navigate to Accommodation page
    }
  };

  return (
    <section className="service-section" id="services">
      <div className="section-container">
        <h1 className="section-header">OUR SERVICES</h1>

        <div className="service-row">
          {/* First column with the auto-changing image */}
          <div className="service-image-column">
            <img
              src={serviceImages[selectedService]}
              alt={selectedService}
              className="service-image"
            />
          </div>

          {/* Second column with 6 vertically aligned rectangles for services */}
          <div className="service-rectangles-column">
            {services.map((service, index) => (
              <button
                key={index}
                className={`service-rectangle ${selectedServiceIndex === index ? 'active' : ''}`}
                onClick={() => handleRectangleClick(service)} // Add onClick handler
              >
                {service}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service1;
