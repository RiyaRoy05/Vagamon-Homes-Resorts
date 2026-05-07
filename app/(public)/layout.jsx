import Header from "../components/common/Header";
import Footer from "../components/sections/Footer";

export default function PublicLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
