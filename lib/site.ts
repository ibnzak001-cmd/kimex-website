export const site = {
  name: "Kimex",
  phone: "08032847223",
  whatsapp: "2348132847223",
  address: "LG Showroom, Ogooluwa",
  url: "https://kimex-website.vercel.app",
  services: [
    {
      title: "AC Installation",
      text: "Neat, safe fitting for your home or office.",
    },
    { title: "AC Maintenance", text: "Routine checks to prevent breakdowns." },
    {
      title: "AC Servicing",
      text: "Cleaning and tune-ups for better cooling.",
    },
    { title: "Washing Machine Repair", text: "Fault finding and repair." },
    { title: "Fridge Repair", text: "Fixes for cooling and power problems." },
  ],
  images: {
    hero: "/hero.jpg",
    about: "/about.jpg",
    services: {
      "AC Installation": "/services/ac-installation.jpg",
      "AC Maintenance": "/services/ac-maintenance.jpg",
      "AC Servicing": "/services/ac-servicing.jpg",
      "Washing Machine Repair": "/services/washing-machine-repair.jpg",
      "Fridge Repair": "/services/fridge-repair.jpg",
    } as Record<string, string>,
  },
  reviews: [
    { name: "John Doe", text: "Nice service!" },
    { name: "Jane Smith", text: "Very professional and efficient." },
    { name: "Mike Johnson", text: "Highly recommend their services." },
    { name: "Emily Davis", text: "Quick response and great results." },
  ] as {
    name: string;
    text: string;
  }[],
  prices: {
    "AC Installation": "₦15,000",
    "AC Maintenance": "₦5,000",
    "AC Servicing": "₦8,000",
    "Washing Machine Repair": "₦3,000",
    "Fridge Repair": "₦4,000",
  } as Record<string, string>,
  gallery: [] as string[],
  faqs: [
    {
      q: "How do I book a repair?",
      a: "Use the booking form, call us or send a WhatsApp message.",
    },
    {
      q: "What should I include in my request?",
      a: "The appliance, the problem you noticed and your address.",
    },
    {
      q: "Which services do you offer?",
      a: "AC installation, maintenance and servicing, plus fridge and washing machine repair.",
    },
  ],
  mapEmbed:
    "https://maps.google.com/maps?q=7.9597967,4.2128337&z=15&output=embed",
  mapLink: "https://maps.app.goo.gl/2tFSLTB1CcnXRuNLA",
  social: { facebook: "#sfd", instagram: "#", x: "#" },
  hours: ["Mon - Sat: 8:00 AM - 6:00 PM", "Sunday: Closed"],
};
