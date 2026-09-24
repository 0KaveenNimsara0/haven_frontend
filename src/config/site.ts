/**
 * HAVEN Site & Contact Configuration
 * Single source of truth for branding, contact actions, and deployment meta.
 * Fictional demonstration notice: Never persists personal inquiry info or simulates real transactions.
 */

export interface ContactConfig {
  brandName: string;
  brandTagline: string;
  conceptNote: string;
  // WhatsApp international phone format without '+' or spaces, or undefined if unset
  whatsappNumber?: string;
  // Official support/inquiry email, or undefined if unset
  email?: string;
  // Telephone contact, or undefined if unset
  phone?: string;
  // Physical or regional office label
  officeLocation?: string;
  // Production site URL (no trailing slash)
  productionSiteUrl?: string;
  // Source repository URL
  repositoryUrl?: string;
  // Social links (can be omitted or left blank if unconfigured)
  socials: {
    instagram?: string;
    journal?: string;
    pinterest?: string;
  };
}

export const siteConfig: ContactConfig = {
  brandName: "HAVEN",
  brandTagline: "Somewhere worth slowing down.",
  conceptNote:
    "HAVEN is an open-source concept showcase exploring fictional boutique villas across Sri Lanka. It does not provide real booking transactions or verified property guarantees.",
  // Real WhatsApp number for demonstration inquiry encoding (or leave undefined to test graceful fallback)
  whatsappNumber: "94770000000",
  email: "curator@haven-villas.demo",
  phone: "+94 (0) 91 224 8890",
  officeLocation: "Galle Fort & Colombo, Sri Lanka",
  productionSiteUrl: "https://0kaveennimsara0.github.io/haven_frontend",
  repositoryUrl: "https://github.com/0KaveenNimsara0/haven_frontend",
  socials: {
    instagram: "https://instagram.com",
    journal: "/about",
    pinterest: "https://pinterest.com",
  },
};
