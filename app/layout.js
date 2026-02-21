import "./globals.css";
import Header from "./components/common/Header";
import Footer from "./components/sections/Footer";

export const metadata = {
  title: "Vagamon Homes & Resorts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
