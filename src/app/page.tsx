import Header from "@/components/Header";
import HeroLeft from "@/components/HeroLeft";
import Circles from "@/components/Circles";
import BackgroundVideo from "@/components/BackgroundVideo";

export default function Home() {
  return (
    <div className="app">
      <BackgroundVideo />
      <Header />
      <main className="hero">
        <HeroLeft />
        <div className="hero-right">
          <Circles />
        </div>
      </main>
    </div>
  );
}
