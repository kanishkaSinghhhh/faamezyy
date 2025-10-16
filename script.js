// Sample poster data
const posters = [
  {
    name: "Minimal Abstract",
    img: "https://via.placeholder.com/300x400?text=Poster+1",
    price: "₹199"
  },
  {
    name: "Vintage Travel",
    img: "https://via.placeholder.com/300x400?text=Poster+2",
    price: "₹249"
  },
  {
    name: "Aesthetic Collage",
    img: "https://via.placeholder.com/300x400?text=Poster+3",
    price: "₹299"
  },
  {
    name: "Custom Polaroid Set",
    img: "https://via.placeholder.com/300x400?text=Poster+4",
    price: "₹199"
  }
];

// WhatsApp number (change this!)
const whatsappNumber = "919876543210";

// Dynamically load posters
const container = document.getElementById("posterContainer");
posters.forEach(poster => {
  const card = document.createElement("div");
  card.classList.add("poster");
  card.innerHTML = `
    <img src="${poster.img}" alt="${poster.name}">
    <h3>${poster.name}</h3>
    <p>${poster.price}</p>
    <button onclick="orderNow('${poster.name}')">Order Now</button>
  `;
  container.appendChild(card);
});

// WhatsApp redirect
function orderNow(posterName) {
  const message = `Hi! I'm interested in ordering the "${posterName}" poster.`;
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
