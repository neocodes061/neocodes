window.PRICING_CONFIG = {
  currency: "₹",
  whatsappNumber: "916292109200",
  packages: [
    {
      id: "starter",
      badge: "Limited Launch Offer • 5 Slots Left",
      name: "Starter Launch",
      tagline: "A lightweight, search-ready website for your business",
      originalPrice: 4999,
      offerPrice: 2999,
      deliveryDays: "3 Days",
      popular: false,
      ctaText: "Claim ₹2,999 Slot",
      features: [
        "1 Page Only (Pre-built template swap)",
        "1 Floating WhatsApp / Contact Button",
        "Mobile-responsive layout",
        "Google Search Console setup & indexing",
        "sitemap.xml & robots.txt configuration"
      ],
      // excluded: [
      //   "No contact forms or Google Maps embed"
      // ]
    }
  ],
  estimator: {
    basePrice: 2999,
    baseLabel: "Starter Launch (1 page, mobile-ready design, SEO setup)",
    baseDays: 3,
    extraPage: {
      label: "Additional Pages",
      pricePerUnit: 750,
      maxUnits: 15,
      daysPerUnit: 0.5,
      description: "Extra inner pages with layout & content setup"
    },
    addons: [
      { id: "contact_form", name: "Contact / Lead Form", price: 499, daysAdded: 0.5, description: "Custom inquiry or booking form connected to your email", defaultChecked: false },
      { id: "maps_embed", name: "Google Maps Embed", price: 299, daysAdded: 0, description: "Interactive location pin embedded on your page", defaultChecked: false },
      { id: "analytics", name: "Google Analytics Setup", price: 499, daysAdded: 0.5, description: "GA4 setup with visitor consent controls", defaultChecked: false },
      { id: "gbp_setup", name: "Google Business Profile Setup", price: 1499, daysAdded: 1, description: "Profile creation/optimization, categories & website linking", defaultChecked: false },
      { id: "blog_setup", name: "Blog Setup", price: 2499, daysAdded: 2, description: "Lightweight blog index and article layout with up to 3 starter posts", defaultChecked: false },
      { id: "razorpay", name: "Razorpay Payment Integration", price: 2999, daysAdded: 2, description: "Hosted checkout setup; gateway fees are paid to the provider", defaultChecked: false }
    ]
  }
};
