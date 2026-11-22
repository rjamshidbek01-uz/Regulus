import { ImageResponse } from "next/og";
import Regi from "./components/Regi";

// Picture shown when a Regulus link is shared (Telegram, Instagram, search results).
// Text uses the standard Uzbek spelling (approved exception: it is read outside the app).
export const alt = "Regulus — ingliz tilini o'zbek tilida o'rganing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The image renderer only understands plain elements, so expand Regi's inner components first.
const flat = (el) => {
  if (Array.isArray(el)) return el.map(flat);
  if (!el || typeof el !== "object") return el;
  if (typeof el.type === "function") return flat(el.type(el.props));
  if (el.type === Symbol.for("react.fragment")) return flat(el.props.children);
  return el.props?.children === undefined ? el : { ...el, props: { ...el.props, children: flat(el.props.children) } };
};
const STAR = "M32 6l5.5 12.2 13.2-2.5-2.5 13.2L60 32l-11.8 3.1 2.5 13.2-13.2-2.5L32 58l-5.5-12.2-13.2 2.5 2.5-13.2L4 32l11.8-3.1-2.5-13.2 13.2 2.5z";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 80px", background: "linear-gradient(160deg, #0b1034 0%, #151a52 55%, #262b78 100%)", color: "#f4f6ff" }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 40, fontWeight: 700, color: "#ffbf2f", marginBottom: 24 }}><svg width="48" height="48" viewBox="0 0 64 64" style={{ marginRight: 14 }}><path fill="#ffbf2f" d={STAR} /></svg>Regulus</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>
            <span>Ingliz tilini</span>
            <span style={{ color: "#ffbf2f" }}>o'zbek tilida</span>
            <span>o'rganing</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#bcc3ea", marginTop: 28 }}>80 bo'lim · 240 dars · A1-B2 · bepul</div>
        </div>
        <div style={{ display: "flex", width: 380, height: 420, alignItems: "flex-end", justifyContent: "center" }}>
          {flat(<Regi mood="wave" size={360} />)}
        </div>
      </div>
    ),
    size,
  );
}
