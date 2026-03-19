'use client'
import React, { useState } from "react";
import style from './style.module.scss';
import { Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image';

import Accordion from 'react-bootstrap/Accordion';
import AccordionItem from 'react-bootstrap/AccordionItem';
import AccordionHeader from 'react-bootstrap/AccordionHeader';
import AccordionBody from 'react-bootstrap/AccordionBody';

const faqData = [
  {
    key: "0",
    title: "Connect Your Social Media Accounts",
    content: "Easily link all your social media platforms like Facebook, Instagram, and Twitter to manage them from a single dashboard.",
    image: "/images/landing-page/feature-bg.png"
  },
  {
    key: "1",
    title: "Receive all Messages & Comments",
    content: "Get every comment and direct message in one inbox, so you never miss a customer interaction again.",
    image: "/images/landing-page/faq-img2.png"
  },
  {
    key: "2",
    title: "Reply to all of them Using Engage Beast AI",
    content: "Use AI-powered smart replies to respond to messages quickly and efficiently with personalized content.",
    image: "/images/landing-page/feature-bg.png"
  },
  {
    key: "3",
    title: "Analyze Performance with Smart Insights",
    content: "View reports on engagement, followers, and content performance with detailed analytics powered by AI.",
    image: "/images/landing-page/faq-img2.png"
  }
];

const Faq = () => {
  const [activeKey, setActiveKey] = useState("0");

  const handleToggle = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  const currentFaq = faqData.find(faq => faq.key === activeKey) || faqData[0];

  return (
    <div className={`${style['faq-section']} ptb-100`} id="faq">
      <div className="cust-container">
        <div className={style['section-top']}>
          <div className="section-title">
            <h2>Streamline Your <span>Social Media</span> with <span>Engage Beast AI</span></h2>
            <p>Engage Beast has transformed the way I manage my social media! The user-friendly interface makes scheduling posts a breeze</p>
          </div>
        </div>
        <div className="faq-details">
          <Row>
            <Col md={6} sm={12} xs={12}>
              <div className="accordion-details">
                <Accordion activeKey={activeKey}>
                  {faqData.map(({ key, title, content }) => (
                    <AccordionItem eventKey={key} key={key} className={`${activeKey === key ? 'active' : ''}`}>
                      <AccordionHeader onClick={() => handleToggle(key)}>
                        {title}
                      </AccordionHeader>
                      <AccordionBody>
                        <p>{content}</p>
                      </AccordionBody>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Col>
            <Col md={6} sm={12} xs={12}>
              <div className={style['faq-img-border']}>
                <div className={style['faq-img']}>
                  <img
                    src={currentFaq.image}
                    width={552}
                    height={360}
                    alt="FAQ Visual"
                    key={activeKey}
                  />
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Faq;
