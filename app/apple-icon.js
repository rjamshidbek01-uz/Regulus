import { ImageResponse } from "next/og";

// Home-screen icon (iPhone and app installs): the Regulus star.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#151a52" }}>
        <svg width="140" height="140" viewBox="0 0 64 64"><path fill="#ffbf2f" d="M32 6l5.5 12.2 13.2-2.5-2.5 13.2L60 32l-11.8 3.1 2.5 13.2-13.2-2.5L32 58l-5.5-12.2-13.2 2.5 2.5-13.2L4 32l11.8-3.1-2.5-13.2 13.2 2.5z" /></svg>
      </div>
    ),
    size,
  );
}
