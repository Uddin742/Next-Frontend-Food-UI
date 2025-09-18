import Header from "@/components/Header.jsx";
import FrontPage from "@/components/FrontPage.jsx";
import PopularCategory from "@/components/PopularCategory.jsx";
import PopularCardsCarousel from "@/components/PopularCardsCarousel.jsx";
import AboutUs from "@/components/AboutUs.jsx";
import Footer from "@/components/Footer.jsx";

export default function Home() {
  return (
    <main>
      <Header />
      <FrontPage />
      <PopularCategory />
      <PopularCardsCarousel />
      <AboutUs />
      <Footer />
    </main>
  );
}
