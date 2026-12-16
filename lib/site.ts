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
    hero: "https://unsplash.com/photos/washing-mashine-is-leaked-working-man-plumber-repairs-a-washing-machine-in-laundry-rlDXqiohs4g",
    about:
      "https://unsplash.com/photos/a-portrait-group-photo-of-machanic-team-smilling-in-front-of-garage-with-thumb-up-the-professional-engineer-colleague-in-uniform-teamwork-concept-bf1USHp1aW4",
    services: {
      "AC Installation":
        "https://unsplash.com/photos/rear-view-of-a-man-cleaning-air-conditioning-system-HsNtqUNWOqk",
      "AC Maintenance": "",
      "AC Servicing":
        "https://unsplash.com/photos/a-couple-of-men-standing-on-top-of-a-roof-iS5GDeLDk0E",
      "Washing Machine Repair":
        "https://unsplash.com/photos/2bzTQ4hkYMQ/download?force=true&w=800",
      "Fridge Repair":
        "https://www.istockphoto.com/photo/calling-appliance-repair-service-gm1454379016-490053509?utm_source=unsplash&utm_medium=affiliate&utm_campaign=srp_photos_top&utm_content=https%3A%2F%2Funsplash.com%2Fs%2Fphotos%2FWashing-Machine-Repair&utm_term=Washing+Machine+Repair%3A%3A%3A%3A8d2b4ecc-4ccf-4abd-b30f-a24b12db04e5",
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
};
