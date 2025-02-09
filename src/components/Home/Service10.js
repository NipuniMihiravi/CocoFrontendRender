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
                            <h2>Co-Operate Events</h2>
                            <p>At CocoLoco, we provide the perfect setting for your corporate event, combining professionalism with a touch of elegance. Our versatile outdoor venue, with its serene poolside and garden views, offers an ideal atmosphere for team-building activities, conferences, workshops, or celebratory events. Whether you're hosting a small meeting or a large-scale corporate gathering, our venue accommodates your needs with style and sophistication.</p>
                            <p>We understand the importance of a seamless event, and our dedicated team is here to ensure every detail is taken care of, from catering to customized event setups. With a focus on professionalism and high-quality service, CocoLoco provides the ideal environment for networking, collaboration, and making a lasting impression.</p>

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
