/* ============================================================
   BTech Build Space: company settings.
   Edit this file to change contact details and prices.
   ============================================================ */
window.SITE = {
  phone: "+91 89199 81700",             // shown on the page
  whatsapp: "918919981700",             // digits only, with country code
  email: "",                            // add your business email; hidden while empty
  instagram: "https://www.instagram.com/btechbuildspace/",
  address: "Chaitanyapuri Colony, Manikonda, Hyderabad",

  /* All plans start from the same price. */
  plans: [
    {
      name: "Mini Project", from: true, price: "₹3,000", note: "For 2nd and 3rd year students",
      features: ["Working source code", "Short project report", "Presentation slides", "Setup help on your laptop", "Code walkthrough session"]
    },
    {
      name: "Major Project", from: true, price: "₹3,000", note: "For final year students", popular: true,
      features: ["Everything in Mini Project", "Full documentation", "Architecture and flow diagrams", "Viva preparation with mock Q&A", "Demo rehearsal", "Bug fixes after delivery"]
    },
    {
      name: "Research Paper", from: true, price: "₹3,000", note: "Writing guidance",
      features: ["Topic and literature guidance", "IEEE format structuring", "Results and graphs review", "Language and citation check"]
    }
  ]
};
