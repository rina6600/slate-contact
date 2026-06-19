import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      {/* サイト全体のヘッダー */}
      <Header />

      {/* ファーストビュー */}
      <HeroSection />

      {/* About セクション */}
      <AboutSection />

      {/* Contact セクション */}
      <ContactSection />

      {/* フッター */}
      <Footer />
    </>
  );
}

export default App;
