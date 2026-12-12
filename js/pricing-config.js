window.PRICING_CONFIG = {
  currency: "₹",
  whatsappNumber: "919831756788",
  packages: [
    {
      id: "starter",
      badge: "Limited Launch Offer • 5 Slots Left",
      name: "Starter Launch",
      tagline: "Get online fast with a search-ready single-page site",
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
      excluded: [
        "No contact forms or Google Maps embed"
      ]
    },
    {
      id: "growth",
      badge: "Most Popular • Launch Offer",
      name: "Business Growth",
      tagline: "Complete multi-page presence built to convert local leads",
      originalPrice: 11999,
      offerPrice: 6499,
      deliveryDays: "5–7 Days",
      popular: true,
      ctaText: "Choose Business Growth",
      features: [
        "1 to 5 Pages with template layout tweaks",
        "Contact forms + floating WhatsApp button",
        "Google Maps embed",
        "On-page SEO per page",
        "Google Search Console setup, sitemap.xml & robots.txt",
        "Google Business Profile (GBP) setup",
        "Mobile & tablet responsiveness"
      ],
      optionalAddonsNote: "Optional add-ons available: Google Analytics setup (+₹499)"
    }
  ],
  estimator: {
    basePrice: 2999,
    baseLabel: "Starter Base (1 Pre-built Page, Floating Contact Button, Search Console, Sitemap & robots.txt)",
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
      { id: "analytics", name: "Google Analytics Setup", price: 499, daysAdded: 0.5, description: "GA4 traffic and visitor tracking integration", defaultChecked: false },
      { id: "gbp_setup", name: "Google Business Profile Setup", price: 1499, daysAdded: 1, description: "Profile creation/optimization, categories & website linking", defaultChecked: false },
      { id: "static_blog", name: "Static Blog Setup", price: 2499, daysAdded: 2, description: "Clean blog index + article template with up to 3 starter posts", defaultChecked: false },
      { id: "razorpay", name: "Razorpay Payment Integration", price: 2999, daysAdded: 2, description: "Payment button/checkout setup + mandatory policy pages", defaultChecked: false },
      { id: "custom_ui", name: "Custom UI Design (Non-Template)", price: 4999, daysAdded: 3, description: "Bespoke layout & custom visual design from scratch", defaultChecked: false }
    ]
  }
};
