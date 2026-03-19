"use client"
import React, { useEffect, useRef, useState } from "react";
import Style from './style.module.scss';
import { Col, Row } from "react-bootstrap";
import Image from 'next/image'


const Feature = () => {

    const [activeBox, setActiveBox] = useState('both');
    



    return (
        <>
            <div className={`${Style['feature-section']} ptb-100`} id="feature">
                <div className="cust-container">
                    <div className={Style['section-top']}>
                        <Row style={{alignItems: 'center'}}>
                            <Col md={12} lg={7} xs={12}>
                                <h2>Streamline Your <span>Social Media</span> with <span>Engage Beast AI</span></h2>
                            </Col>
                            <Col md={12} lg={5} xs={12}>
                                <p>Engage Beast has transformed the way I manage my social media! The user-friendly interface makes scheduling posts a breeze</p>
                            </Col>
                        </Row>

                    </div>
                    <div className={Style['feature-details']}>
                        <div className={`${Style['left']} ${(activeBox === 'left' || activeBox === 'both') ? Style['active'] : ''}`}
                            onMouseOver={() => setActiveBox('left')}>
                            <div className={Style['card']}>
                                <div className={Style['card-top']}>
                                    <h3>AI Generated Smart Replies</h3>
                                    <p>Streamline Your Social Media withStreamline Your Social Media with</p>

                                </div>
                                <div className={Style['card-btm']}>
                                    {/* <Image 
                                    className={Style['short-img']}
                                        src="/images/landing-page/animtion-img.png"
                                        width={504}
                                        height={358}
                                        alt="Picture of the author"/> */}
                                    {/* <Image
                                        className={Style['big-img']}
                                        src="/images/landing-page/feature-bg.png"
                                        width={504}
                                        height={358}
                                        alt="Picture of the author"
                                    /> */}
                                    <img src="/images/landing-page/feature-bg.png" alt="" height={358} width={504} className={Style['big-img']}/>
                                </div>
                            </div>
                        </div>
                        <div className={`${Style['right-card']} ${(activeBox === 'right' || activeBox === 'both') ? Style['active'] : ''}`}
                            onMouseOver={() => setActiveBox('right')}>
                            <div className={Style['card']}>
                                <div className={Style['card-top']}>
                                    <div className={Style['middle-img']}>
                                        <Image
                                            src="/images/landing-page/dragon-img.svg"
                                            width={100}
                                            height={100}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                    <div className={`${Style['one-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon1.svg"
                                            width={57}
                                            height={57}
                                            alt="landing-page-icon1"
                                        />
                                    </div>
                                    <div className={`${Style['two-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon2.svg"
                                            width={42}
                                            height={42}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                    <div className={`${Style['three-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon3.svg"
                                            width={42}
                                            height={42}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                    <div className={`${Style['four-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon4.svg"
                                            width={57}
                                            height={57}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                    <div className={`${Style['five-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon5.svg"
                                            width={42}
                                            height={42}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                    <div className={`${Style['six-img']} ${Style['card-animation']}`}>
                                        <Image
                                            src="/images/landing-page/landing-page-icon6.svg"
                                            width={42}
                                            height={42}
                                            alt="Picture of the author"
                                        />
                                    </div>
                                </div>
                                <div className={Style['card-btm']}>
                                            <h3>Everything in One Place</h3>
                                            <p>Streamline Your Social Media withStreamline Your Social Media with</p>

                                        </div>
                            </div>
                        </div>
                    </div>
                    <p style={{ textAlign: 'center' }} className={Style['coming-soon-text']}>And many more Features are <span>Coming Soon...</span></p>
                </div>
            </div>    
        </>
    );
};

export default Feature;
