import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css'; // Assuming your CSS file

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

        return () => clearInterval(intervalId); // Clear interval on component unmount
    }, []);

    const fetchGalleryImages = async () => {
        try {
            // Fetch the documents with the specific name "Cocoloco Menu"
            const response = await axios.get(API_URL, {
                params: { name: "Cocoloco Menu" } // Adjust the query based on your backend API
            });

            console.log('Fetched items:', response.data);

            if (response.data && response.data.length > 3) {
                // Access the fourth document in the response data array (index 3)
                const selectedGallery = response.data[3];
                setGalleryImages(selectedGallery.images); // Set the images array directly from the selected document
            } else {
                console.error("Not enough data found; expected more than 3 items.");
            }
        } catch (error) {
            console.error('Error fetching gallery images:', error);
        }
    };

    return (
        <div className="package-heading1">
            <h1>Our Menu</h1>
            <p>
                Here is our mouthwatering menu, carefully crafted for you to enjoy and customize to your liking. Feel free to discuss your preferences with us, and together we’ll tailor the perfect experience for you. We are committed to delivering the very best service, ensuring your satisfaction every step of the way.
            </p>

            <div className="package-container1">
                <table className="package-table1">
                    <tbody>
                        <tr>
                            <td className="package-content1">
                                <div className="package-content-text1">
                                    <h2>Cocoloco Menu</h2>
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
                                                alt={`Gallery image ${index + 1} for Cocoloco Menu`} // Descriptive alt text for accessibility
                                                className="gallery-image1-package" // Apply styling from CSS
                                            />
                                        ))
                                    ) : (
                                        <p>Currently no special offers available in Cocoloco Garden</p> // Fallback if no images are available
                                    )}
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="package-menu-image">
                <img src={`${process.env.PUBLIC_URL}/images/food1.jpg`} alt="Delicious food dish 1" />
                <img src={`${process.env.PUBLIC_URL}/images/Food2.jpg`} alt="Delicious food dish 2" />
                <img src={`${process.env.PUBLIC_URL}/images/Food3.jpg`} alt="Delicious food dish 3" />
                <img src={`${process.env.PUBLIC_URL}/images/Food4.jpg`} alt="Delicious food dish 4" />
                <img src={`${process.env.PUBLIC_URL}/images/Food5.jpg`} alt="Delicious food dish 5" />
            </div>
        </div>
    );
};

export default CoverImageFive;
