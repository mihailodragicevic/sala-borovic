import { createRoot } from "react-dom/client";
import "@fontsource/gilda-display/latin-400.css";
import "@fontsource/gilda-display/latin-ext-400.css";
import "@fontsource/alegreya-sans/latin-400.css";
import "@fontsource/alegreya-sans/latin-ext-400.css";
import App from "./App.tsx";
import heroImg from "@/assets/hero-venue.webp";
import heroImgMobile from "@/assets/responsive/hero-venue-mobile.webp";
import "./index.css";

const preloadHeroImage = () => {
  if (window.location.pathname !== "/") return;
  if (document.querySelector('link[data-critical-image="home-hero"]')) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = heroImg;
  link.setAttribute("fetchpriority", "high");
  link.setAttribute("imagesrcset", `${heroImgMobile} 768w, ${heroImg} 1200w`);
  link.setAttribute("imagesizes", "(min-width: 1024px) 44vw, 100vw");
  link.setAttribute("data-critical-image", "home-hero");
  document.head.appendChild(link);
};

preloadHeroImage();

createRoot(document.getElementById("root")!).render(<App />);
