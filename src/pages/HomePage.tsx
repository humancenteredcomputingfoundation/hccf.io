import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { gtldImage }from"../services/gtldAsset";
import { pamphletImage }from"../services/pamphletAsset";
import { pamphletImage2 }from"../services/pamphletAsset2";
import{crowdfundingUrl}from"../services/siteConfig";
const heroImageOne = `/assets/hero1-BgqQwsAm.jpg`;
const heroImageTwo = `/assets/hero2-D_l0gLKn.jpg`;
const heroImageThree = `/assets/hero3-BoLs3bJO.jpg`;
const responseImage = `/assets/hero4-BViF-RVJ.jpg`;
export default function HomePage() {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [openAccordion, setOpenAccordion] = React.useState<number | null>(0);
  const [touchStart, setTouchStart] = React.useState<number | null>(null);
  const [touchEnd, setTouchEnd] = React.useState<number | null>(null);
  const navigate = useNavigate();
  const nextSlide = () => setActiveSlide(current => (current + 1) % 4);
  const previousSlide = () => setActiveSlide(current => current === 0 ? 3 : current - 1);
  const toggleAccordion = (index: number) => setOpenAccordion(current => current === index ? null : index);
  return <div className="homepage">
    <section className="hero-section">
      <button className="hero-carousel-arrow hero-left-arrow" onClick={previousSlide} aria-label="Previous Slide">{`❮`}</button>
      <button className="hero-carousel-arrow hero-right-arrow" onClick={nextSlide} aria-label="Next Slide">{`❯`}</button>
      <div className="hero-carousel-viewport" onTouchStart={e=>{setTouchEnd(null),setTouchStart(e.targetTouches[0].clientX)}} onTouchMove={e=>{setTouchEnd(e.targetTouches[0].clientX)}} onTouchEnd={()=>{if(!touchStart||!touchEnd)return;let e=touchStart-touchEnd;e>50?nextSlide():e<-50&&previousSlide()}}>
        <div className="hero-carousel-track" style={{transform:`translateX(-${activeSlide*100}%)`}}>
          <div className="hero-slide">
            <div className="hero-content-wrapper">
              <div className="hero-left">
                <span className="hero-badge">{`SUPPORT THE .SELF CROWDFUNDING`}</span>
                <h1 className="hero-title">
                  {`Help Build a `}
                  <br />
                  {`More Human `}
                  <br />
                  <span className="title-bold">{`Digital Future`}</span>
                </h1>
                <p className="hero-subtext">{`Help HCCF advance .self, a proposed top-level domain for personal digital autonomy, privacy and self-hosting. Donate to support the initiative and help build internet infrastructure that serves people.`}</p>
                <div className="hero-actions self-hero-actions">
                  <a href={crowdfundingUrl()} className="hero-cta-btn crowdfunding-cta">{`Donate to .self →`}</a>
                  <Link to="/self-gtld" className="hero-secondary-btn">{`Learn about .self →`}</Link>
                </div>
              </div>
              <div className="hero-right hero-right-center">
                <div className="gtld-image-frame">
                  <img src={pamphletImage2} alt=".self proposed top-level domain pamphlet" decoding="async" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-slide">
            <div className="hero-content-wrapper">
              <div className="hero-left">
                <span className="hero-badge">{`VISION & INSIGHTS`}</span>
                <h1 className="hero-title">
                  {`Reclaiming Our `}
                  <br />
                  <span className="title-bold">{`Digital Selves`}</span>
                </h1>
                <p className="hero-subtext">{`Explore HCCF's vision for a human-centered Top-Level Domain designed to return identity control, digital autonomy, and agency back to individuals.`}</p>
                <div className="hero-actions self-hero-actions">
                  <button className="hero-cta-btn" onClick={()=>navigate(`/2026/06/21/reclaiming-our-digital-selves-hccfs-vision-for-a-human-centered-top-level-domain/`)}>{`Learn More →`}</button>
                  <a href="/dot-self.pdf" download="dot-self.pdf" className="hero-secondary-btn self-hero-download">{`Download Pamphlet ↓`}</a>
                </div>
              </div>
              <div className="hero-right hero-right-center">
                <div className="gtld-image-frame">
                  <img src={pamphletImage} alt=".self Pamphlet" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-slide">
            <div className="hero-content-wrapper">
              <div className="hero-left">
                <span className="hero-badge">{`MAJOR MILESTONE`}</span>
                <h1 className="hero-title">
                  {`Our gTLD `}
                  <br />
                  {`Application is `}
                  <br />
                  <span className="title-bold">{`Submitted`}</span>
                </h1>
                <p className="hero-subtext">{`We have officially submitted our application for a new human-centered Top-Level Domain. Follow our milestone progress and full evaluation journey.`}</p>
                <button className="hero-cta-btn" onClick={()=>navigate(`/self-gtld#gtld-timeline-section`)}>{`View Submission Journey →`}</button>
              </div>
              <div className="hero-right hero-right-center">
                <div className="gtld-image-frame">
                  <img src={gtldImage} alt="gTLD Application Submitted Milestone" loading="lazy" decoding="async" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-slide">
            <div className="hero-content-wrapper">
              <div className="hero-left">
                <h1 className="hero-title">
                  {`Technology `}
                  <br />
                  {`That Serves `}
                  <br />
                  <span className="title-bold">{`Humanity`}</span>
                </h1>
                <p className="hero-subtext">{`The Human-Centered Computing Foundation builds the infrastructure, standards, and ecosystem needed to make ethical technology the default, not the exception.`}</p>
              </div>
              <div className="hero-right">
                <div className="static-images-grid">
                  <div className="static-card">
                    <img src={heroImageOne} alt="Human centered tech 1" loading="lazy" decoding="async" />
                  </div>
                  <div className="static-card">
                    <img src={heroImageTwo} alt="Human centered tech 2" loading="lazy" decoding="async" />
                  </div>
                  <div className="static-card">
                    <img src={heroImageThree} alt="Human centered tech 3" loading="lazy" decoding="async" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-carousel-dots">
          <button className={`dot ${activeSlide===0?`active`:``}`} onClick={()=>setActiveSlide(0)} aria-label="Slide 1" />
          <button className={`dot ${activeSlide===1?`active`:``}`} onClick={()=>setActiveSlide(1)} aria-label="Slide 2" />
          <button className={`dot ${activeSlide===2?`active`:``}`} onClick={()=>setActiveSlide(2)} aria-label="Slide 3" />
          <button className={`dot ${activeSlide===3?`active`:``}`} onClick={()=>setActiveSlide(3)} aria-label="Slide 4" />
        </div>
      </div>
    </section>
    <section className="waitlist-promo" aria-labelledby="home-waitlist-title">
      <div className="section-container waitlist-promo-inner">
        <div>
          <span className="waitlist-eyebrow">THE .SELF WAITLIST</span>
          <h2 id="home-waitlist-title">What would your .self name be?</h2>
          <p>Express interest in your preferred name for free. No reservation, priority or registration is granted.</p>
        </div>
        <Link to="/waitlist" className="waitlist-button waitlist-button-primary">Join the .self waitlist →</Link>
      </div>
    </section>
    <section className="problem-section">
      <div className="section-container">
        <span className="section-tag">{`THE PROBLEM`}</span>
        <h2 className="problem-main-title">{`The Internet's ability to connect humans has been exploited for profit`}</h2>
        <p className="problem-description">{`The prevailing digital economy extracts value from individuals rather than returning it to them. Data is harvested, attention is monetized, and software is architected to create dependency, not empower users.`}</p>
        <div className="accordion-list">
          <div className={`accordion-item ${openAccordion===0?`is-open`:``}`}>
            <button className="accordion-header" onClick={()=>toggleAccordion(0)}>
              <span>{`Exploitative Business Models`}</span>
              <span className="accordion-icon">{openAccordion===0?`—`:`+`}</span>
            </button>
            <div className={`accordion-body-wrapper ${openAccordion===0?`is-open`:``}`}>
              <div className="accordion-body-inner">
                <div className="accordion-body">{`When a product is free to use, the data users generate is the real product being sold to others. Whether it's to sell targeted advertisements or to train AI models, personal information is harvested like a crop and productized without meaningful consent or benefit to the user generating that value.`}</div>
              </div>
            </div>
          </div>
          <div className={`accordion-item ${openAccordion===1?`is-open`:``}`}>
            <button className="accordion-header" onClick={()=>toggleAccordion(1)}>
              <span>{`Entrapping Subscription Lock-In`}</span>
              <span className="accordion-icon">{openAccordion===1?`—`:`+`}</span>
            </button>
            <div className={`accordion-body-wrapper ${openAccordion===1?`is-open`:``}`}>
              <div className="accordion-body-inner">
                <div className="accordion-body">{`Subscription-based software platforms are designed for retention through complexity and data captivity, which makes switching costs deliberately high. Convenience comes at the cost of freedom.`}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="response-section">
      <div className="response-left">
        <span className="section-tag-light">{`OUR RESPONSE`}</span>
        <h2 className="response-title">{`An integrated ecosystem for human-centered technology`}</h2>
        <p className="response-subtext">{`HCCF pursues its mission through four reinforcing initiatives: infrastructure, standards, certification, and community support.`}</p>
      </div>
      <div className="response-right" style={{backgroundImage:`url(${responseImage})`}}>
        <div className="response-card-overlay">
          <div className="card-badge-icon" />
          <span className="card-category">{`INFRASTRUCTURE`}</span>
          <p className="card-text">{`As an approved participant in ICANN's Applicant Support Program (ASP), we are applying for a new generic Top-Level Domain (gTLD) designed around human-centered principles. This namespace will serve as a secure home for human-centered technologies, governed by built-in anti-abuse protections and equitable access rules.`}</p>
        </div>
      </div>
    </section>
    <section className="page-cta-section">
      <div className="section-container">
        <div className="cta-card">
          <h2 className="cta-title">{`Want to build an ethical digital web together?`}</h2>
          <p className="cta-description">{`Whether you are an engineer, researcher, privacy advocate, or curious user, we invite you to connect with us and help redefine technology for human empowerment.`}</p>
          <button className="cta-btn" onClick={()=>navigate(`/waitlist`)}>{`Join the .self Waitlist →`}</button>
        </div>
      </div>
    </section>
  </div>};

