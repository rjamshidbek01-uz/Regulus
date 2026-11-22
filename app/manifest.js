export default function manifest() {
  return {
    name: "Regulus — İngliz tilini özbek tilida örganing",
    short_name: "Regulus",
    description: "İngliz tilini özbek tilida örganing: qisqa darslar, luğat va AI ustoz.",
    start_url: "/learn",
    display: "standalone",
    background_color: "#0b1034",
    theme_color: "#0b1034",
    lang: "uz",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
