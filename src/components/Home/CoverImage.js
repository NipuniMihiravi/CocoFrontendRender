import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './App.css'; // Ensure this imports slick-carousel styles as well



const CoverImage = () => {
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        // Hard-coded image paths instead of base64 data
        const hardCodedImages = [
            { imageData: "/images/serv4.webp" }, // Replace with the actual paths to your images
            { imageData: "/images/new.webp" },
            { imageData: "/images/new2.webp" },
            { imageData: "/images/cover5.webp" },

        ];

        setGallery(hardCodedImages);
    }, []);

    // Settings for the carousel
    const carouselSettings = {
        dots: true, // Enable dots for navigation
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 6000
    };

    return (
        <div className="cover-image">
            {gallery.length > 0 ? (
                <Slider {...carouselSettings}>
                    {gallery.map((image, index) => (
                        <div key={index} className="image-wrapper">
                            <img
                                src={image.imageData} // Directly using the image path
                                className="image-container img" // Class for the image styling
                                alt={`Cover ${index + 1}`} // Descriptive alt text for accessibility
                            />
                        </div>
                    ))}
                </Slider>
            ) : (
                <p>No cover images available.</p>
            )}
        </div>
    );
};

export default CoverImage;
