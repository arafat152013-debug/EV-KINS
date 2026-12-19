/* =====================================================================
   EV King: shop info and scooty list.
   To change anything, ask Claude in chat. Keep the commas (,) and quotes (").
   ===================================================================== */

/* Shop info */
const SHOP = {
  phone:    "01711249072",
  whatsapp: "01711249072",
  email:    "ev.king@gmail.com",
  address:  "Shivgonj, Sylhet, Bangladesh",
  hours:    "Open every day, 10:00 AM – 8:00 PM",
  mapLink:  "https://maps.app.goo.gl/zmpRUYpC3usM8r7B7",
  currency: "৳"
};

/* Scooty list.
   price:  a number like 85000, or the text "Call for price".
   color:  the scooty colour, used for search and the colour filter.
   range:  optional price range text, or "".
   status: "Available" or "Stock Out".     tag: "New", "Premium", "Best Seller" or "". */
const PRODUCTS = [
  {
    name: "Red Electric Scooter",
    color: "Red",
    price: 150000,
    image: "retro.jpg",
    status: "Available",
    tag: "",
    desc: "Retro style scooty with a wide comfortable seat and backrest.",
    specs: {
      "Top speed": "70 km/h"
    }
  },
  {
    name: "White Electric Scooter",
    color: "White",
    price: 90000,
    image: "white.jpg",
    status: "Available",
    tag: "",
    desc: "White electric scooter with a front basket and a rear carrier.",
    specs: {}
  },
  {
    name: "Grey Electric Scooter",
    color: "Grey",
    price: 120000,
    image: "t08.jpg",
    status: "Available",
    tag: "Premium",
    desc: "Premium electric scooter with LED headlight and advanced braking system.",
    specs: {
      "Motor power": "1500W",
      "Top speed": "70 km/h",
      "Battery": "Lithium 72V 40A",
      "Range": "Up to 100 km"
    }
  }
];

/* "Why electric" points */
const FEATURES = [
  { title: "Low running cost", text: "Much cheaper than petrol" },
  { title: "Eco friendly",     text: "No petrol, no smoke" },
  { title: "Home charging",    text: "Charge at home" },
  { title: "Easy to ride",     text: "Simple and smooth" }
];
