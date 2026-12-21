export const SITE_URL = "https://thefigcrew.com";
export const EMAIL = "hello@thefigcrew.com";
export const WHATSAPP_URL =
  "https://wa.me/919711293173?text=Hi%20The%20Fig%20Crew%2C%20I%27d%20like%20to%20talk%20about%20growing%20my%20business.";
export const SOCIAL = {
  linkedin: "https://www.linkedin.com/company/thefigcrew/",
  instagram: "https://www.instagram.com/thefig.crew/",
  facebook: "https://www.facebook.com/profile.php?id=61586783489893",
};

/**
 * Paste a form service URL (Formspree, HubSpot, Make, etc.) to receive booking, newsletter
 * and careers submissions directly. Left empty, forms fall back to a pre-filled email.
 * Can also be set at build time with NEXT_PUBLIC_FORM_ENDPOINT.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

/** Default share image (Open Graph / Twitter), 1200x630. Generated from app/opengraph-image.png. */
export const OG_IMAGE = [
  {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "The Fig Crew: growth consulting for stalled businesses",
  },
];
