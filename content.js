/* =====================================================================
   FRIX WEBSITE CONTENT
   ---------------------------------------------------------------------
   Edit this file to change what the website says. You never need to
   touch index.html.

   Rules that keep the site working:
   • Keep the quotes "..." around text, and the commas between items.
   • To hide something (a phone number, Instagram, hours...), leave it
     empty: ""  — the site simply won't show it.
   • Prices are plain numbers (no ₹ sign): 229, not "₹229".
   • After saving, refresh the page to see your changes.
   ===================================================================== */

window.FRIX = {

  /* ---------- BRAND ---------- */
  brand: {
    name: "Frix",
    tagline: "Feel the twist. Crave the Frix.",
    founded: "2025",
    region: "Kerala"
  },

  /* ---------- CONTACT & SOCIAL ----------
     instagram: just the handle, without the @   e.g. "frix.kerala"
     whatsapp:  number with country code, digits only  e.g. "919876543210"
     phone:     how you want it shown  e.g. "+91 98765 43210"           */
  contact: {
    instagram: "frixint",          /* Instagram username, without the @ */
    whatsapp: "",
    phone: "+91 87145 67152",
    email: ""
  },

  /* ---------- BRANCHES ----------
     Add or remove a branch by copying or deleting one { ... } block.
     mapsLink: paste the branch's Google Maps share link. If left empty,
     "Get directions" searches Google Maps for "Frix <branch name>".     */
  branches: [
    {
      name: "Thalassery",
      type: "Main branch",   /* the small label on the outlet card */
      area: "Kadal Palam, beside the old sea bridge",
      address: "",
      hours: "",
      phone: "",
      mapsLink: ""
    },
    {
      name: "Kozhikode",
      type: "Franchise",
      area: "Kovoor",
      address: "",
      hours: "",
      phone: "",
      mapsLink: ""
    }
  ],

  /* ---------- LANDING PAGE (HERO) ----------
     A full-screen video with a heading on top.
     video:       shown on laptops and tablets
     videoMobile: shown on phones (can be a lighter copy of the same clip)
     poster:      a still frame shown while the video loads
     To change the video, put the new file in the assets folder and
     write its name here.                                               */
  hero: {
    title: "Welcome to Frix",
    subtitle: "",
    video: "assets/hero-loop.mp4",
    videoMobile: "assets/hero-loop-mobile.mp4",
    poster: "assets/hero-poster.jpg"
  },

  /* ---------- SCROLLING TEXT STRIPS ---------- */
  tickerTop: ["100% Halal", "Thalassery", "Kozhikode", "Nashville Heat", "Hot Honey Strips", "Disco Fries", "King Beef", "Buffalo Wings", "Est. 2025"],
  tickerBottom: ["Burgers", "Chicken Strips", "Chicken Wings", "Loaded Fries", "Cool Drinks", "100% Halal"],

  /* ---------- INVEST PAGE (invest.html) ----------
     The WhatsApp button opens a chat with this number and the message below already typed. */
  invest: {
    whatsappNumber: "918714567152",        /* country code + number, digits only */
    whatsappMessage: "Hi Frix! I would like to know more about investing in a Frix outlet and owning a share in it. Could you share the details?",
    buttonLabel: "Talk to us on WhatsApp",
    intro: "Frix is looking for investors who want to own a share in a Frix outlet. If you believe in great food and want to grow with us, let's talk.",
    pointsTitle: "Why invest in Frix",
    points: [
      { title: "Own a share of an outlet", text: "Invest in a Frix outlet and hold a share in it, growing with the brand as it grows." },
      { title: "Already serving", text: "Our main branch at Kadal Palam, Thalassery and our franchise outlet in Kovoor, Kozhikode are open and serving every day." },
      { title: "Room to grow", text: "We are planning five more Frix outlets in 2027, and we want the right partners alongside us." },
      { title: "A recipe people come back for", text: "Fresh, 100% halal smash burgers, wings and loaded fries, built over a year of recipe trials." }
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Message us", text: "Tap the WhatsApp button. Your message is already written; just send it." },
      { title: "Meet the founders", text: "We'll set up a call or a visit to talk through the outlet, the numbers and your questions." },
      { title: "Agree on your share", text: "We agree on the investment and your share in the outlet, and put it in writing." }
    ],
    ctaTitle: "Interested in owning a piece of Frix?",
    ctaText: "Send us a message and the founders will get back to you personally."
  },

  /* ---------- FOOD PHOTOS (the carousel on the home page) ----------
     Add, remove or reorder photos here. Put new photos in assets/food/.
     Portrait photos (3:4) look best. tag is the small line above the name. */
  gallery: {
    title: "Fried crispy, daily",
    subtitle: "A taste of what's coming out of the fryer. Swipe, tap or just watch.",
    autoplaySeconds: 3.5,
    items: [
      { image: "assets/food/smash-beef.jpg",     name: "Smash Beef Burger",        tag: "Beef burgers" },
      { image: "assets/food/double-beef.jpg",    name: "King Beef Burger",         tag: "Beef burgers" },
      { image: "assets/food/loaded-fries.jpg",   name: "Animal Beef Fries",        tag: "Loaded fries" },
      { image: "assets/food/wings.jpg",          name: "Buffalo Wings",            tag: "Chicken wings" },
      { image: "assets/food/chicken-burger.jpg", name: "Nashville Chicken Burger", tag: "Chicken burgers" }
    ]
  },

  /* ---------- MENU ----------
     Each category becomes one tab. Only one tab shows at a time.
     defaultCategory: the id of the tab that is open when the page loads.
     showPrices: false hides all prices on the menu (they stay saved here).
     An item:  { name: "...", price: 229, description: "...", bestSeller: true }
     description and bestSeller are optional.
     A category can split its items into groups (like Burgers below).   */
  menu: {
    defaultCategory: "burgers",
    showPrices: false,   /* true shows the price on every menu item */
    categories: [
      {
        id: "drinks",
        tab: "Cool Drinks",
        title: "Cool",
        subtitle: "Drinks",
        note: "6 flavours",
        items: [
          { name: "Licious Litchi", price: 90 },
          { name: "Gorgeous Green", price: 90 },
          { name: "Virgin Mojito", price: 90 },
          { name: "Punchy Passion", price: 90 },
          { name: "Wavy Watermelon", price: 90 },
          { name: "Orgasmic Orange", price: 90 }
        ]
      },
      {
        id: "fries",
        tab: "Loaded Fries",
        title: "Loaded",
        subtitle: "Fries",
        note: "Classic to fully loaded",
        items: [
          { name: "Potato Fries", price: 100, description: "Golden crispy fries seasoned to perfection." },
          { name: "Peri Peri Fries", price: 109, description: "Classic fries tossed in spicy peri peri seasoning." },
          { name: "Cheese Fries", price: 149, description: "Crispy fries loaded with creamy cheese sauce." },
          { name: "Disco Fries (Chicken Loaded)", price: 239, description: "Loaded fries topped with chicken, cheese sauce & signature toppings.", bestSeller: true },
          { name: "Animal Beef Fries (Beef Loaded)", price: 269, description: "Loaded fries topped with seasoned beef, cheese sauce & special house toppings.", bestSeller: true }
        ]
      },
      {
        id: "wings",
        tab: "Chicken Wings",
        title: "Chicken",
        subtitle: "Wings",
        note: "5 wings per serving",
        items: [
          { name: "Peri Peri Wings", price: 229, description: "5 crispy chicken wings seasoned with peri peri spice." },
          { name: "Buffalo Wings", price: 249, description: "5 chicken wings tossed in rich buttery buffalo sauce.", bestSeller: true }
        ]
      },
      {
        id: "strips",
        tab: "Strips",
        title: "Chicken",
        subtitle: "Strips",
        note: "5 strips per serving",
        items: [
          { name: "Peri Peri Strips", price: 209, description: "5 crispy chicken strips served with peri peri seasoning." },
          { name: "Nashville Strips", price: 249, description: "5 spicy Nashville-style chicken tenders tossed in signature Nashville sauce.", bestSeller: true },
          { name: "Hot Honey Strips", price: 259, description: "5 crispy chicken strips coated in sweet & spicy hot honey glaze." }
        ]
      },
      {
        id: "burgers",
        tab: "Burgers",
        title: "Frix",
        subtitle: "Burgers",
        note: "Chicken & beef",
        groups: [
          {
            name: "Chicken Burgers",
            items: [
              { name: "Fried Chicken Burger", price: 219, description: "Crispy fried chicken, iceberg slaw, jalapeños and cheese sauce." },
              { name: "Mangifera Chicken Burger", price: 229, description: "Fried chicken tossed in buffalo sauce with mango slaw.", bestSeller: true },
              { name: "Nashville Chicken Burger", price: 239, description: "Crispy chicken coated in spicy Nashville-style sauce." }
            ]
          },
          {
            name: "Beef Burgers",
            items: [
              { name: "OG Beef Burger (Single)", price: 229, description: "Beef patty, jalapeños, caramelised onions, pickled cucumber, herb mayo, cheese slice, BBQ sauce." },
              { name: "OG Beef Burger (Double)", price: 269, description: "Double beef patty, jalapeños, caramelised onions, pickled cucumber, herb mayo, cheese slice, BBQ sauce." },
              { name: "King Beef Burger (Single)", price: 229, description: "Smashed beef patty, sautéed mushrooms, jalapeños and creamy Swiss sauce.", bestSeller: true },
              { name: "King Beef Burger (Double)", price: 279, description: "Double smashed beef patties, sautéed mushrooms, jalapeños and creamy Swiss sauce.", bestSeller: true },
              { name: "Smash Beef Burger (Single)", price: 229, description: "Smashed beef patty, lettuce, tomato, pickled onion and chef's special sauce." },
              { name: "Smash Beef Burger (Double)", price: 279, description: "Double smashed beef patties, lettuce, tomato, pickled onion and chef's special sauce.", bestSeller: true }
            ]
          }
        ]
      }
    ]
  },

  /* ---------- OUR STORY ----------
     Each chapter has a small label (shown beside it), a heading and
     paragraphs. The first chapter opens the section, and its first
     paragraph becomes the big headline.
     A paragraph written as { text: "...", highlight: true } shows in yellow.  */
  story: {
    chapters: [
      {
        "label": "2023",
        "heading": "",
        "paragraphs": [
          "Somewhere along the way, burgers became café food.",
          "Cozy seats. Fancy spaces. Big bills. Something to sit down for and make an occasion out of.",
          "We thought burgers deserved a different kind of story.",
          "Back in 2023, Sayed Safvan and Thufail set out with a simple idea: bring the American-style burger experience to Kerala. No unnecessary frills. No waiting around. Just order, grab, bite and go.",
          {
            "text": "That's how the idea of Frix was born.",
            "highlight": true
          }
        ]
      },
      {
        "label": "2024",
        "heading": "It started with an idea. Then came the trials.",
        "paragraphs": [
          "Frix wasn't built overnight, and it certainly didn't begin with a shop.",
          "We explored different ways to bring our idea to life, even taking it to the streets with a food truck. Every experiment taught us something new and brought us closer to what Frix needed to be.",
          {
            "text": "But one thing was never up for compromise: the taste.",
            "highlight": true
          },
          "To get that right, we teamed up with Chef Naahil and spent much of 2024 experimenting, refining and perfecting our food through countless trials.",
          "Because a great burger isn't just about how it looks. It's about that first bite, the next one, and the craving that brings you back."
        ]
      },
      {
        "label": "2025",
        "heading": "From the sea bridge to something bigger.",
        "paragraphs": [
          "In 2025, everything came together.",
          "We opened our first Frix takeaway counter at Kadal Palam, Thalassery, right beside the old sea bridge.",
          {
            "text": "No tables. No elaborate interiors. No fuss.",
            "highlight": true
          },
          "Just great burgers, quick service, and the sea right in front of you.",
          "And Thalassery showed us that we were onto something.",
          "People came for the burgers, came back for the taste, and soon, the Frix experience began travelling beyond its first home.",
          "Our next stop was Calicut, with our franchise outlet at Kovoor. A little further from where it all started, but with the same flavour, spirit and belief."
        ]
      },
      {
        "label": "Always",
        "heading": "What we believe.",
        "paragraphs": [
          "We believe a great burger doesn't need a fancy café.",
          "It needs great taste, quality ingredients, quick service and the freedom to enjoy it wherever you like.",
          "On the way to somewhere. By the beach. With friends. Or simply whenever a craving hits.",
          {
            "text": "That's the Frix way.",
            "highlight": true
          }
        ]
      },
      {
        "label": "2027",
        "heading": "What's next? More Frix. More places. More cravings.",
        "paragraphs": [
          "The sea bridge was only the beginning.",
          "As we look ahead, we're setting our sights on five more Frix outlets across Kerala in 2027.",
          "New neighbourhoods. New faces. New burger lovers.",
          "But wherever Frix goes, one thing stays the same: our belief that great burgers should be simple, satisfying and accessible to everyone.",
          {
            "text": "From a small idea in 2023 to a growing burger movement, this is just the beginning.",
            "highlight": true
          }
        ]
      }
    ],
    people: [
      { name: "Sayed Safvan", role: "Founder" },
      { name: "Muhammed Thufail", role: "Co-founder" }
    ]
  },

  /* ---------- QUESTIONS (FAQ) ---------- */
  faqs: [
    { question: "Where can I find Frix?", answer: "Our first takeaway counter is at Kadal Palam, Thalassery, right beside the old sea bridge. Our franchise outlet is at Kovoor, Kozhikode." },
    { question: "Is Frix halal?", answer: "Yes — Frix is 100% halal, at every outlet." },
    { question: "Can I invest in Frix?", answer: "Yes. Frix is looking for investors who want to own a share in a Frix outlet, as we plan five more outlets in 2027. Visit the Invest in Frix page or message us on WhatsApp to know more." },
    { question: "When did Frix start?", answer: "The idea started in 2023. After a year of recipe trials with Chef Naahil, our first takeaway counter opened at Kadal Palam, Thalassery in 2025." }
  ]
};
