// CLOUDFLARE STREAM CONFIGURATION

const STREAM_CUSTOMER_CODE = "YOUR_CUSTOMER_CODE";

const STREAM_VIDEO_IDS = {
  precision: "https://25e8e53b4a872be690c51dbe974f6519.r2.cloudflarestorage.com/stw",
  fabrication: "YOUR_VIDEO_UID_2",
  maintenance: "YOUR_VIDEO_UID_3"
};

// Load videos into portfolio tiles

document.querySelectorAll("[data-stream-video]").forEach(iframe => {

  const videoId = STREAM_VIDEO_IDS[iframe.dataset.streamVideo];

  if (!videoId || videoId.startsWith("YOUR_")) return;

  iframe.src =
    `https://customer-${STREAM_CUSTOMER_CODE}.cloudflarestream.com/${videoId}/iframe?autoplay=true&muted=true&loop=true&controls=false`;

  iframe.closest(".work-tile").classList.add("has-video");

});
// Update this email address to the workshop's real enquiry email.
const WORKSHOP_EMAIL = "ravigaddamwar.cha@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Workshop enquiry — " + form.get("service"));
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nPhone: ${form.get("phone")}\nService: ${form.get("service")}\n\nRequirement:\n${form.get("message") || "Not specified"}`
  );
  window.location.href = `mailto:${WORKSHOP_EMAIL}?subject=${subject}&body=${body}`;
});
