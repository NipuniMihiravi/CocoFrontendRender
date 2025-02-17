import React from 'react';
import './App.css'; // Assuming your CSS file
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom

const Service3 = () => {
    const navigate = useNavigate(); // Initialize navigate

    // Function to handle navigation
    const handleNavigate = () => {
        navigate('/galleries'); // Navigate to the gallery page
    };

    return (
    div className="about-events-container">
                    {/* First table for images and content */}
                    <div className="about-events-grid">
                    <div className="about-events-images">
                                     <img src="/images/G1.jpg" alt="about" />
                                     <img src="/images/G2.jpg" alt="about" />
                                     <img src="/images/G3.jpg" alt="about" />
                                     <img src="/images/G4.jpg" alt="about" />
                                   </div>

                         <div className="about-events-content">
                                                    <h2 className="about-header-service">Photo Shoot</h2>
                             <p className="about-events-description">
                            <p>Celebrate the spirit of Sinhala and Tamil New Year (Awrudu) at Cocoloco Garden with your family, friends, and colleagues! Our lush garden setting provides the perfect location for enjoying traditional Awrudu festivities, where you can immerse yourself in the cultural charm and vibrant atmosphere of this special occasion.</p> <p>We offer a variety of exciting Awrudu games that are perfect for all ages. Bring out your competitive spirit and enjoy classic games like:</p> <ul> <li><strong>Racing games:</strong> Challenge your family and friends in fun foot races or sack races, creating laughter and friendly competition.</li> <li><strong>Egg-and-spoon race:</strong> A classic, where precision and balance are key as you race against others while holding an egg on a spoon.</li>
                             <li><strong>Kunu Keliya (Tug of War):</strong>
                             A test of strength and teamwork, where two teams pull against each other in a fun battle of wills.</li>
                              <li><strong>Kanamutti (Coconut Bowling):</strong>
                              Test your skills in this exciting game where you aim to knock down targets using a coconut.</li>
                               <li><strong>Pillow fights:</strong> A playful yet competitive activity, sure to bring out some hearty laughter.</li> <li><strong>Traditional dancing:</strong> Enjoy the rhythms of folk music and participate in lively traditional dances like the "Kandyan" dance.</li> </ul> <p>We also offer a variety of delicious Awrudu treats and food stations, where you can savor traditional sweets like <em>Kavum</em>, <em>Kokis</em>, and <em>Asmi</em> while enjoying the festivities.</p> <p>Whether it's a family gathering, a corporate event with your colleagues, or a day out with friends, Cocoloco Garden promises a day full of laughter, fun, and cherished memories. We’ve curated the perfect environment for everyone to enjoy the Awrudu games, bond with loved ones, and experience the rich cultural traditions of Sri Lanka.</p> <p>For more information about our Awrudu celebration packages, games, and to book your spot, don’t hesitate to contact us. Click the link below to learn more and plan your perfect Awrudu celebration at Cocoloco Garden!</p>
</p>
                            <button className="service-button" onClick={handleNavigate}>
                                Click Here For See More Gallery ..
                            </button>
                         </div>
                                                                                  </div>
                                                                                </div>

    );
};

export default Service3;
