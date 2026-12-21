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
 * Form delivery. Booking, newsletter and careers submissions are emailed straight to
 * hello@thefigcrew.com through Web3Forms (free, 250 submissions a month). The access key is
 * public by design: it only lets the site send to the inbox it was created for.
 * Get one at https://web3forms.com with hello@thefigcrew.com, then set
 * NEXT_PUBLIC_WEB3FORMS_KEY in .env.production. Without a key, forms fall back to a
 * pre-filled email. NEXT_PUBLIC_FORM_ENDPOINT can point at another JSON form service instead.
 */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
export const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT || (WEB3FORMS_KEY ? "https://api.web3forms.com/submit" : "");

/** Default share image (Open Graph / Twitter), 1200x630. Generated from app/opengraph-image.png. */
export const OG_IMAGE = [
  {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "The Fig Crew: growth consulting for stalled businesses",
  },
];
