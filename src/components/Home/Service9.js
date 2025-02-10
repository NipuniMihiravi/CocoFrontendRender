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
        <div className="table-container">
            <table className="service-table">
                <tbody>
                    <tr>
                        <td className="image2-column">
                            <div className="image2-grid">
                                {/* Render four different images manually */}
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/dayout1.jpg`}
                                    className="service2-image"
                                    alt="Night Out Event 1"
                                />
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/dayout2.jpg`}
                                    className="service2-image"
                                    alt="Night Out 2"
                                />
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/dayout3.jpg`}
                                    className="service2-image"
                                    alt="Night Out 3"
                                />
                                <img
                                    src={`${process.env.PUBLIC_URL}/images/dayout4.jpg`}
                                    className="service2-image"
                                    alt="Night Out 4"
                                />
                            </div>
                        </td>
                        <td className="content-column">
                            <h2>Birthday Events Celebrations</h2>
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
