export const defaultHost = "hccf.onmy.cloud";
export const donationDestination = "https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet";

export function crowdfundingUrl(
  hostname = typeof window !== "undefined" ? window.location.hostname : defaultHost
) {
  const resolvedHost =
    hostname || (typeof window !== "undefined" ? window.location.hostname : defaultHost);
  // A Vercel-generated preview hostname cannot be used to create our own subdomain.
  if (/\.vercel\.app$/i.test(resolvedHost)) return donationDestination;
  const local =
    !resolvedHost ||
    resolvedHost === "localhost" ||
    resolvedHost.endsWith(".localhost") ||
    /^\d+(\.\d+){3}$/.test(resolvedHost) ||
    resolvedHost.includes(":");
  if (local) return donationDestination;
  const domain = resolvedHost.replace(/^www\./i, "");
  return `https://crowdfunding.${domain}/`;
}

// Waitlist submissions are expressions of interest, not domain registrations.
export const selfWaitlistFormPath = '/en-US/embed/newsletter-form/join-the-self-waitlist';
export const selfWaitlistFormUrl = `https://www.zeffy.com${selfWaitlistFormPath}`;
export const selfWaitlistCampaignUrl = 'https://www.zeffy.com/en-US/donation-form/self-help-build-a-more-human-centered-internet';
