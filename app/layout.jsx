import "./globals.css";

export const metadata = { 
  title: "TTD online",
  description: "Service in your hands"
};

export default function RootLayout({ children }) {
  return (
    <html className="font-sans">
      <body>{children}</body>
    </html>
  );
}