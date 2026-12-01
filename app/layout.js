import "./globals.css";

export const metadata = {
  title: "PIXORA® — Digital experiences with intention",
  description: "An independent creative studio shaping brands, digital products and experiences with clarity and character."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
