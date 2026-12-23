// The archive is intended for a custom domain at the site root.
export const defaultHost = "hccf.onmy.cloud";
export const donationDestination = "https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet";
export function crowdfundingUrl(hostname = window.location.hostname) {
  // A Vercel-generated preview hostname cannot be used to create our own subdomain.
  if (/\.vercel\.app$/i.test(hostname || "")) return donationDestination;
  const local = !hostname || hostname === "localhost" || hostname.endsWith(".localhost") || /^\d+(\.\d+){3}$/.test(hostname) || hostname.includes(":");
  if (local) return donationDestination;
  const domain = hostname.replace(/^www\./i, "");
  return `https://crowdfunding.${domain}/`;
}

// Waitlist submissions are expressions of interest, not domain registrations.
export const selfWaitlistFormPath = '/en-US/embed/newsletter-form/join-the-self-waitlist';
export const selfWaitlistFormUrl = `https://www.zeffy.com${selfWaitlistFormPath}`;
export const selfWaitlistCampaignUrl = 'https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet';
