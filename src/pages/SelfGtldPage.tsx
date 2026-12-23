import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function SelfGtldPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);

  return (
    <div className={"gtld-page"}>
      <section className={"gtld-hero-section"}>
        <div className={"section-container"}>
          <span className={"gtld-tag"}>{"PROPOSED DIGITAL NAMESPACE"}</span>
          <h1 className={"gtld-hero-title"}>
            {"Introducing "}
            <span className={"title-teal"}>{".self"}</span>
          </h1>
          <p className={"gtld-hero-text"}>
            {
              ".self is a proposed generic top-level domain (gTLD) and an initiative of the nonprofit Human-Centered Computing Foundation (HCCF), intended to establish a safe, ethical home namespace for human-centered technology and personal digital autonomy. This page explains the proposal and documents its ICANN application journey."
            }
          </p>
          <div className="waitlist-hero-actions">
            <Link to="/waitlist" className="cta-btn">
              Join the .self waitlist →
            </Link>
            <p>
              Free expression of interest, not a domain reservation or
              registration.
            </p>
          </div>
        </div>
      </section>
      <section className={"gtld-about-section"}>
        <div className={"section-container"}>
          <h2 className={"gtld-section-title"}>
            {"Why HCCF is proposing .self"}
          </h2>
          <div className={"self-explanation-layout"}>
            <div className={"self-stacked-content"}>
              <div className={"gtld-col-text"}>
                <p>
                  {
                    "HCCF’s mission is to help create technology that serves the people using it. In today’s digital landscape, personal data and user connections are routinely funneled through centralized platforms and exploited for ad revenue or data harvesting. HCCF proposes .self as a secure, human-scale namespace that prioritizes privacy, individual sovereignty, end-to-end data ownership and transparent network governance."
                  }
                </p>
                <p>
                  {
                    "The intended beneficiaries are individuals and the technologies they use in their own lives, including tools that help people control their digital presence."
                  }
                </p>
              </div>
              <div className={"gtld-col-text"}>
                <h2 className={"gtld-section-title"}>
                  {"How .self could support self-hosting"}
                </h2>
                <p>
                  {
                    "HCCF envisions a namespace that helps personal devices and self-hosted services connect using open-source software clients. This could make it easier for human-centered products to work together without requiring people to rely entirely on centralized platforms."
                  }
                </p>
              </div>
            </div>
            <figure className={"self-pamphlet-figure"}>
              <img
                src={"/assets/Pamphlet-BI9PRhu8.png"}
                alt={
                  ".self pamphlet: proposed top-level domain for self-hosting, outlining its infrastructure and core features"
                }
                loading={"lazy"}
                decoding={"async"}
              />
            </figure>
          </div>
          <div className={"gtld-col-text self-principles"}>
            <h2 className={"gtld-section-title"}>
              {"Principles guiding .self"}
            </h2>
            <ul className={"gtld-feature-list"}>
              <li>
                <strong>{"Built-in Anti-Abuse Rules:"}</strong>
                {
                  " Strong governance mechanisms to prevent malicious exploitation and spam within the namespace."
                }
              </li>
              <li>
                <strong>{"Privacy by Default:"}</strong>
                {
                  " Architectural protections against unauthorized tracking and surveillance."
                }
              </li>
              <li>
                <strong>{"Equitable Access:"}</strong>
                {
                  " Structured under ICANN's ASP framework to ensure sustainable, non-extractive availability."
                }
              </li>
            </ul>
            <div className={"gtld-wiki-box"}>
              <span>
                {"Learn more about community efforts around the domain:"}
              </span>
              <a
                href={"https://icannwiki.org/.self"}
                target={"_blank"}
                rel={"noopener noreferrer"}
                className={"gtld-inline-link"}
              >
                {"Read .self on ICANNWiki →"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className={"gtld-status-section"}>
        <div className={"section-container"}>
          <h2 className={"gtld-section-title"}>
            {"Application journey: what is proposed and what is confirmed?"}
          </h2>
          <div className={"gtld-status-card"}>
            <p className={"gtld-card-text"}>
              {
                "The .self namespace and its associated technical services remain proposals. The milestones below document HCCF’s published application status; they do not establish approval, delegation, launch or registration availability."
              }
            </p>
          </div>
          <div className={"gtld-status-grid"}>
            <div className={"gtld-status-card"}>
              <div className={"gtld-status-header"}>
                <span className={"status-badge"}>{"MILESTONE REACHED"}</span>
                <span className={"status-date"}>{"12-Aug-2026"}</span>
              </div>
              <h2 className={"gtld-card-title"}>
                {"gTLD Application Formally Submitted"}
              </h2>
              <p className={"gtld-card-text"}>
                {
                  "HCCF has submitted its application through ICANN's Applicant Support Program (ASP) for the "
                }
                <strong>{".self"}</strong>
                {
                  " generic Top-Level Domain (gTLD). This marks a crucial step forward in establishing dedicated, privacy-focused internet infrastructure operating for user benefit rather than corporate extraction."
                }
              </p>
              <div className={"gtld-actions"}>
                <a
                  href={
                    "https://www.linkedin.com/feed/update/urn:li:activity:7493457576991535105/?actorCompanyId=109999756"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                  className={"gtld-external-btn"}
                >
                  {"View Announcement on LinkedIn →"}
                </a>
              </div>
            </div>
            <div className={"gtld-image-container"}>
              <img
                src={"/assets/gTLD_Marked_spaced-DDFp0PG6.png"}
                alt={"ICANN Application Milestones showing Submitted status"}
                className={"gtld-milestone-img"}
                loading={"lazy"}
                decoding={"async"}
              />
            </div>
          </div>
        </div>
      </section>
      <section id="gtld-timeline-section" className="gtld-timeline-section">
        <div className={"section-container"}>
          <h2 className={"gtld-section-title"}>{"ICANN Evaluation Stages"}</h2>
          <div className={"gtld-timeline-grid"}>
            <div className={"timeline-item completed"}>
              <div className={"timeline-marker"}>{"✓"}</div>
              <div className={"timeline-content"}>
                <h3>{"1. Application Submission"}</h3>
                <p>
                  {
                    "Completed on August 12, 2026. Official documentation submitted via ICANN Applicant Support Program."
                  }
                </p>
              </div>
            </div>
            <div className={"timeline-item completed"}>
              <div className={"timeline-marker"}>{"✓"}</div>
              <div className={"timeline-content"}>
                <h3>{"2. Pre-Evaluation Processing"}</h3>
                <p>
                  {
                    "Completed on October, 2026. Verification of eligibility criteria, financial stability, and operational capabilities."
                  }
                </p>
              </div>
            </div>
            <div className={"timeline-item current"}>
              <div className={"timeline-marker"}>{"•"}</div>
              <div className={"timeline-content"}>
                <h3>{"3. String Evaluation & Contention"}</h3>
                <p>
                  {
                    "Underway. Technical evaluation of requested gTLD string and resolution of potential conflicts."
                  }
                </p>
              </div>
            </div>
            <div className={"timeline-item pending"}>
              <div className={"timeline-marker"}>{"•"}</div>
              <div className={"timeline-content"}>
                <h3>{"4. Contracting & Delegation"}</h3>
                <p>
                  {
                    "Final registry agreements with ICANN and technical delegation into the DNS root zone."
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={"page-cta-section"}>
        <div className={"section-container"}>
          <div className={"cta-card"}>
            <h2 className={"cta-title"}>{"Follow the .self initiative"}</h2>
            <p className={"cta-description"}>
              {
                "Subscribe through HCCF's existing newsletter to follow progress, or join the community conversation."
              }
            </p>
            <div className={"self-newsletter-embed"}>
              <iframe
                title={
                  "Get .self updates: HCCF newsletter signup powered by Zeffy"
                }
                src={
                  "https://www.zeffy.com/en-US/embed/newsletter-form/sign-up-for-our-newsletter-3475"
                }
                loading={"lazy"}
              />
            </div>
            <div className={"self-cta-actions"}>
              <a
                className={"cta-btn"}
                href={"https://community.hccf.onmy.cloud/"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Join the HCCF community"}
              </a>
              <a
                className={"cta-btn"}
                href={"/dot-self.pdf"}
                download={"dot-self.pdf"}
              >
                {"Download the .self overview (PDF)"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className={"gtld-footer-nav"}>
        <div className={"section-container"}>
          <Link className={"gtld-back-btn"} to={"/"}>
            {"← Back to Homepage"}
          </Link>
        </div>
      </section>
    </div>
  );
}
