// Single source of truth for the Order History cards AND the Track Order page,
// so the status shown on both always matches.
// stage: 0 = Ordered, 1 = In Transit, 2 = Out for Delivery, 3 = Delivered

export const trackingSteps = ["Ordered", "In Transit", "Out for Delivery", "Delivered"];

const orders = [
  {
    id: "TM-2048",
    title: "Playtime Essentials",
    description: "Toys and everyday favorites for playtime.",
    placed: "November 18, 2026",
    status: "Delivered",
    statusClass: "delivered",
    stage: 3,
    price: 2400,
    image: "/image/tap-2.png",
    events: [
      {
        title: "Delivered",
        time: "22 Nov 2026, 14:05",
        note: "Your package was delivered. We hope your pet loves it!",
      },
      {
        title: "Out for Delivery",
        time: "22 Nov 2026, 09:40",
        note: "Your package was with the delivery partner for the final trip.",
      },
      {
        title: "In Transit",
        time: "20 Nov 2026, 18:10",
        note: "Your package left the sorting hub and was on its way to your city.",
      },
      {
        title: "Ordered",
        time: "18 Nov 2026, 09:20",
        note: "We received your order and the shop got it ready.",
      },
    ],
  },
  {
    id: "TM-2047",
    title: "The Daily Bowl",
    description: "A sturdy bowl for your pet’s daily meals.",
    placed: "November 14, 2026",
    status: "In transit",
    statusClass: "inTransit",
    stage: 1,
    price: 1800,
    image: "/image/tap-3.png",
    events: [
      {
        title: "In Transit",
        time: "26 Nov 2026, 18:10",
        note: "Your package left the sorting hub and is on its way to your city.",
      },
      {
        title: "Ordered",
        time: "14 Nov 2026, 11:30",
        note: "We received your order and the shop is getting it ready.",
      },
    ],
  },
];

export default orders;
