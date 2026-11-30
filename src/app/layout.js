import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";

export const metadata = {
  title: "Fern Nichanun — from Bangkok to Seoul, building maps",
  description:
    "Interactive portfolio of Fern Nichanun, a front-end developer for maps and satellite data. Scroll the journey from Bangkok to Seoul.",
  icons: { icon: "/carrot.png", apple: "/carrot.png" },
  themeColor: "#ffcf6e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
