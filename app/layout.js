import "./globals.css";
import Header from "./components/common/Header";

export const metadata = {
  title: "Vagamon Homes & Resorts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
