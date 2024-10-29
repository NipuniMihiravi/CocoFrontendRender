import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import Modal from 'react-modal'; // Assuming your CSS file

Modal.setAppElement('#root');

const CoverImageFive = () => {
    const [galleryImages, setGalleryImages] = useState([]); // Use galleryImages to hold the image data
    const API_URL = 'https://cocoback-6.onrender.com/api/gallery';

    useEffect(() => {
        fetchGalleryImages();

        // Set up periodic pinging every 5 minutes (300000 ms)
        const intervalId = setInterval(() => {
            axios.get(API_URL)
                .then(() => console.log('Ping successful'))
                .catch(error => console.error('Ping failed:', error));
        }, 300000); // Ping every 5 minutes

        return () => clearInterval(intervalId); // Cleanup interval on unmount
    }, []);

    const fetchGalleryImages = async () => {
        try {
            // Fetch the documents with the specific name "Cocoloco Special Package"
            const response = await axios.get(API_URL, {
                params: { name: "Cocoloco Special Package" } // Adjust the query based on your backend API
            });

            console.log('Fetched items:', response.data);

            if (response.data && response.data.length > 1) {
                // Access the second document in the response data array (index 1)
                const selectedGallery = response.data[1]; // Get the second document
                setGalleryImages(selectedGallery.images); // Set the images array directly from the selected document
            } else {
                console.error("Not enough data found, second document not available");
            }
        } catch (error) {
            console.error('Error fetching gallery images:', error);
        }
    };

    return (
        <div className="package-heading1">
            <h1>Our Packages</h1>
            <p>
                Our offerings ensure that you create lasting memories while enjoying quality time together. Below, you'll find detailed information about our thoughtfully crafted packages, along with our mouthwatering menu options tailored to enhance your experience. Dive into our offerings for a delightful day!
            </p>

            <div className="package-container1">
                <table className="package-table1">
                    <tbody>
                        <tr>
                            <td className="package-content1">
                                <div className="package-content-text1">
                                    <h2>Cocoloco Special Package</h2>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td className="cover-package1">
                                <div className="image-gallery1-package">
                                    {galleryImages.length > 0 ? (
                                        galleryImages.map((image, index) => (
                                            <img
                                                key={index}
                                                src={`data:image/jpeg;base64,${image.imageData}`} // Assuming imageData is base64 encoded
                                                alt={`Cocoloco Special Package Image ${index + 1}`} // Descriptive alt text for accessibility
                                                className="gallery-image1-package" // Apply styling from CSS
                                            />
                                        ))
                                    ) : (
                                        <p>Currently No Special Offers Available in Cocoloco Garden</p> // Fallback if no images are available
                                    )}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CoverImageFive;
