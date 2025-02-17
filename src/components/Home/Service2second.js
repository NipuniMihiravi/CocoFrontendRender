import React from 'react';
import './App.css'; // Assuming your CSS file
import { useNavigate } from 'react-router-dom'; // Import useNavigate from react-router-dom

const Service2 = () => {
    const navigate = useNavigate(); // Initialize navigate

    // Function to handle navigation
    const handleNavigate = () => {
        navigate('/galleries'); // Navigate to the gallery page
    };

    return (
        <div className="table-wedd-packagecontainer">
           <div className="wedding-package-container">
               <div className="image2-grid2">
                   <img
                       src={`${process.env.PUBLIC_URL}/package/packwedd.webp`}
                       className="service2-image2"
                       alt="Wedding Event 1"
                   />
                   <img
                       src={`${process.env.PUBLIC_URL}/package/packwedd1.webp`}
                       className="service2-image2"
                       alt="Wedding Event 2"
                   />
                   <img
                       src={`${process.env.PUBLIC_URL}/package/packwedd2.webp`}
                       className="service2-image2"
                       alt="Wedding Event 3"
                   />
                    <img
                                          src={`${process.env.PUBLIC_URL}/package/packwedd3.webp`}
                                          className="service2-image2"
                                          alt="Wedding Event 3"
                                      />
               </div>
           </div>

        </div>

    );
};

export default Service2;
