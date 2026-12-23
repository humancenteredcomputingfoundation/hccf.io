import { Link } from 'react-router-dom';
import ZeffyForm from '../components/ZeffyForm';
import { selfWaitlistFormPath, selfWaitlistFormUrl, selfWaitlistCampaignUrl } from '../services/siteConfig';

export default function WaitlistPage() {
  return <div className="waitlist-page">
    <section className="gtld-hero-section">
      <div className="section-container">
        <span className="gtld-tag">THE .SELF WAITLIST</span>
        <h1 className="gtld-hero-title">Your preferred <span className="title-teal">.self</span> name</h1>
        <p className="gtld-hero-text">HCCF’s proposed .self domain aims to give individuals and communities more control over their websites, apps, personal clouds and digital spaces.</p>
      </div>
    </section>
    <section className="waitlist-content" aria-label="Join the .self waitlist">
      <div className="section-container waitlist-layout">
        <div className="waitlist-information">
          <h2 className="waitlist-heading">What does joining mean?</h2>
          <p>Joining is free. Submitting a preferred name is an expression of interest only. It is not a purchase, reservation or registration and does not grant priority or ownership.</p>
          <p>.self is not currently available for public registration.</p>
          <div className="waitlist-actions">
            <Link className="waitlist-button waitlist-button-primary" to="/self-gtld">Learn more about the .self initiative</Link>
            <a className="waitlist-button waitlist-button-secondary" href={selfWaitlistCampaignUrl} target="_blank" rel="noopener noreferrer">Support the crowdfunding campaign</a>
            <p className="waitlist-note">A donation is not required to join the waitlist.</p>
          </div>
        </div>
        <div className="waitlist-form-card" aria-labelledby="waitlist-form-title">
          <span className="waitlist-eyebrow">FREE TO JOIN</span>
          <h2 id="waitlist-form-title" className="waitlist-heading">Join the .self waitlist</h2>
          {/* <p className="waitlist-form-description">Share your preferred .self name using the form below.</p> */}
          <ZeffyForm formPath={selfWaitlistFormPath} title="Join the .self waitlist — signup form powered by Zeffy" />
          {/* <div className="waitlist-form-help">
            <p>Having trouble loading the form?</p>
            <a className="waitlist-button waitlist-button-secondary" href={selfWaitlistFormUrl} target="_blank" rel="noopener noreferrer">Open the waitlist form on Zeffy</a>
          </div> */}
        </div>
      </div>
    </section>
  </div>;
}
