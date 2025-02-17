import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import Modal from 'react-modal'; // Assuming your CSS file
import { useNavigate } from 'react-router-dom';

Modal.setAppElement('#root');

const CoverImageFive = () => {
const navigate = useNavigate(); // Initialize navigate
    // Manually adding details instead of fetching from a database


    return (
        <div className="package-heading1">
            <h1>Our Packages</h1>
            <p>
                Our offerings ensure that you create lasting memories while enjoying quality time together. Below, you'll find detailed information about our thoughtfully crafted packages, along with our mouthwatering menu options tailored to enhance your experience. Dive into our offerings for a delightful day!
            </p>
<div className="package-reservation">
            <button className="reservations-button" onClick={() => window.location.href='/contact'}>
                                                      <p className="image-gallery1-heading2">Make Your Reservation....</p>
                                                       </button>
                                                       </div>



            <div className="package-container1">
                <table className="package-table1">
                    <tbody>
                        <tr>
                                                    <td className="package-content1">
                                                        <div className="package-content-text1">
                                                            <h2>Cocoloco Package Details</h2>
                                                        </div>
                                                    </td>
                                                </tr>

                        <tr>

                          <td className="cover-package1">
                                <div className="image-gallery1-package">
                                    <div className="gallery-item">
                                    <p className="image-gallery1-heading">DAY OUTING PACKAGE</p>
                                        <button className="image-gallery1-button" onClick={() => window.location.href='/dayouting'}>
                                            <img src="/package/pack-dayout.webp" alt="DAY OUTING PACKAGE" className="gallery-image1-package" />
                                            <p className="image-gallery1-heading3">View More Details.....</p>
                                        </button>



                                    </div>
                                    <div className="gallery-item">
                                    <p className="image-gallery1-heading">SPECIALEVENT PACKAGE</p>
                                    <button className="image-gallery1-button" onClick={() => window.location.href='/special'}>
                                        <img src="/package/packenveryevent.webp" alt="SPECIALEVENT PACKAGE" className="gallery-image1-package" />
                                     <p className="image-gallery1-heading3">View More Details.....</p>
                                    </button>

                                    </div>
                                    <div className="gallery-item">
                                    <p className="image-gallery1-heading">AVRUDU PACKAGE</p>
                                    <button className="image-gallery1-button" onClick={() => window.location.href='/awrudhu'}>
                                        <img src="/package/packawrudu.webp" alt="AVRUDU PACKAGE" className="gallery-image1-package" />
                                    <p className="image-gallery1-heading3">View More Details.....</p>
                                    </button>

                                    </div>
                                    <div className="gallery-item">
                                    <p className="image-gallery1-heading">WEDDING PACKAGE</p>
                                    <button className="image-gallery1-button" onClick={() => window.location.href='/wedding'}>
                                        <img src="/package/packwedd.webp" alt="WEDDING PACKAGE" className="gallery-image1-package" />
                                     <p className="image-gallery1-heading3">View More Details.....</p>
                                    </button>

                                    </div>
                                    <div className="gallery-item">
                                    <p className="image-gallery1-heading">ACCOMMODATION PACKAGE</p>
                                    <button className="image-gallery1-button" onClick={() => window.location.href='/accomadation'}>
                                        <img src="/package/packroom.webp" alt="ACCOMMODATION PACKAGE" className="gallery-image1-package" />
                                     <p className="image-gallery1-heading3">View More Details.....</p>
                                    </button>
                                    </div>

                                  <div className="gallery-item">
                                   <p className="image-gallery1-heading">BRING YOUR OWN CATERING PACKAGE</p>
                                   <button className="image-gallery1-button" onClick={() => window.location.href='/byoc'}>
                                  <img src="/package/packbyoc.webp" alt="ACCOMMODATION PACKAGE" className="gallery-image1-package" />
                                      <p className="image-gallery1-heading3">View More Details.....</p>
                                     </button>
                                       </div>

                                 <div className="gallery-item">
                                  <p className="image-gallery1-heading">PHOTO SHOOT PACKAGE</p>
                                  <button className="image-gallery1-button" onClick={() => window.location.href='/preshoot'}>
                                   <img src="/package/packphotoshoot.webp" alt="PHOTO SHOOT PACKAGE" className="gallery-image1-package" />
                                     <p className="image-gallery1-heading3">View More Details.....</p>
                                    </button>
                                    </div>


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

