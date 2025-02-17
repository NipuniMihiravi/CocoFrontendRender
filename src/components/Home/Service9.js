import React from 'react';
import './App.css'; // Assuming your CSS file
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom

const Service9 = () => {
    const navigate = useNavigate(); // Initialize navigate

    // Function to handle navigation
    const handleNavigate = () => {
        navigate('/galleries'); // Navigate to the gallery page
    };

    return (
     <div className="about-events-container">
                    {/* First table for images and content */}
                    <div className="about-events-grid">
                    <div className="about-events-images">
                                     <img src="/images/dayout1.webp" alt="about" />
                                     <img src="/images/dayout2.webp" alt="about" />
                                     <img src="/images/dayout3.webp" alt="about" />
                                     <img src="/images/dayout4.webp" alt="about" />
                                   </div>

                        <div className="about-events-content">
                           <h2 className="about-header-service">Birthday Event</h2>
                            <p>At CocoLoco, we turn your birthday celebration into a remarkable event with our vibrant and picturesque outdoor venue. Whether you're celebrating with a small group of close friends or hosting a grand gathering, our stunning poolside and garden views set the perfect scene for an unforgettable experience.</p>
                            <p>Our team is dedicated to making your special day extraordinary. From personalized decorations to delicious catering options, we work with you to bring your vision to life, ensuring every moment is filled with joy and laughter.</p>

                            <button className="service-button" onClick={handleNavigate}>
                                Click Here For See More Gallery ..
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Service9;
