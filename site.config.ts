import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "CallieContour",
  tagline: "Soft glam makeup for weddings, destination weddings and events in Vaughan.",
  category: "Makeup artist",
  schemaType: "BeautySalon",
  area: "Vaughan, ON",
  siteUrl: "https://callie-contour-ca.vercel.app",

  theme: {
    preset: "salon-chic",
    colors: { accent: "#554c46" },
    wordmark: "display",
  },

  hero: {
    eyebrow: "Soft glam in Vaughan",
    headline: "Soft glam for weddings and events",
    subhead: "CallieContour is a soft glam makeup artist in Vaughan, for weddings, destination weddings and events, as listed in the bio. To book, DM or email calliecontour@gmail.com.",
    primaryCta: { label: "Email to book", href: "mailto:calliecontour@gmail.com" },
    images: [
      { src: "/images/post-1.jpg", alt: "A soft glam bridal look with a sleek updo by CallieContour", width: 1217, height: 2160 },
      { src: "/images/post-6.jpg", alt: "A soft glam look with a high bun by CallieContour", width: 1128, height: 2000 },
      { src: "/images/post-8.jpg", alt: "A soft glam look with loose waves by CallieContour", width: 770, height: 1366 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Soft glam expert, as listed in the bio",
    "Weddings, destination weddings and events",
    "Vaughan, ON",
    "Book by DM or email",
  ],

  about: {
    title: "Welcome to CallieContour",
    body: [
      "CallieContour is a soft glam makeup artist in Vaughan, Ontario. The bio lists weddings, destination weddings and events, and says to book by DM or email at calliecontour@gmail.com.",
      "Recent work includes soft glam and bridal looks. A December post offered $20 off all in-studio glam appointments, valid December 1 to 31. A November post invited 2027 brides to email to secure a date. Some looks are styled with hair stylist @itsizzyhair, who has a separate account.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A soft glam bridal look with a sleek updo by CallieContour", width: 1217, height: 2160 },
  },

  menu: {
    label: "Services",
    title: "Soft glam and bridal",
    variant: "list",
    showPrices: false,
    priceNote: "DM or email to book. The December in-studio offer is $20 off, valid December 1 to 31, as posted.",
    groups: [
      {
        title: "Makeup",
        items: [
          { name: "Soft glam", description: "Soft glam expert, as listed in the bio." },
          { name: "Bridal, destination and event makeup", description: "Listed in the bio." },
          { name: "In-studio glam appointments", description: "A December post offered $20 off all in-studio glam appointments, valid December 1 to 31." },
          { name: "2027 bridal bookings", description: "A November post invited 2027 brides to email to secure a date." },
        ],
      },
    ],
    footnote: "To book, DM or email calliecontour@gmail.com. Vaughan, ON.",
  },

  gallery: {
    title: "Recent looks",
    items: [
      { src: "/images/post-1.jpg", width: 1217, height: 2160, alt: "A soft glam bridal look with a sleek updo by CallieContour", caption: "Soft glam", href: "https://www.instagram.com/p/DgrCgcivjSn/" },
      { src: "/images/post-6.jpg", width: 1128, height: 2000, alt: "A soft glam look with a high bun by CallieContour", caption: "A bridal look", href: "https://www.instagram.com/p/Dgd9n07BBfQ/" },
      { src: "/images/post-8.jpg", width: 770, height: 1366, alt: "A soft glam look with loose waves by CallieContour", caption: "Soft glam waves", href: "https://www.instagram.com/p/DgTiXNaNnTq/" },
      { src: "/images/post-7.jpg", width: 1056, height: 1878, alt: "A soft glam look with a braided updo by CallieContour", caption: "A soft glam look", href: "https://www.instagram.com/p/DgYvVtSNwgW/" },
      { src: "/images/post-10.jpg", width: 744, height: 1318, alt: "A soft glam look with a pearl necklace by CallieContour", caption: "A soft glam look", href: "https://www.instagram.com/p/DgOXIpFtZlf/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A soft glam look with highlighted hair by CallieContour", caption: "A recent look", href: "https://www.instagram.com/p/DgoPLlMB5DR/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "calliecontour",
    embeds: ["https://www.instagram.com/p/DgrCgcivjSn/", "https://www.instagram.com/p/Dgd9n07BBfQ/", "https://www.instagram.com/p/DgTiXNaNnTq/"],
  },

  order: {
    label: "How to book",
    title: "Book a glam appointment",
    intro: "To book, DM or email calliecontour@gmail.com, as listed in the bio. Brides have been invited to email to secure a date. CallieContour is in Vaughan, ON.",
    headerCtaLabel: "Email to book",
    dmMessage: "Hi CallieContour! I would like to book a makeup appointment.\nDate:\nBridal, destination or event:",
    links: [
      { label: "Email calliecontour@gmail.com", href: "mailto:calliecontour@gmail.com" },
      { label: "Message on Instagram", href: "https://ig.me/m/calliecontour" },
    ],
    note: "Vaughan, ON.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM or email calliecontour@gmail.com, as listed in the bio." },
    { q: "Where are you based?", a: "Vaughan, ON, as listed in the bio." },
    { q: "What do you offer?", a: "Soft glam makeup for weddings, destination weddings and events." },
  ],

  contact: {
    title: "Contact",
    area: "Vaughan, ON",
    email: "calliecontour@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/calliecontour/" },
    ],
  },

  seo: {
    title: "CallieContour | Soft glam makeup artist in Vaughan",
    description: "Soft glam makeup for weddings, destination weddings and events in Vaughan. To book, DM or email.",
    keywords: ["CallieContour", "Vaughan makeup artist", "soft glam bridal makeup", "Toronto bridal makeup"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
