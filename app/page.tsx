import DesignPatternSection from '@/app/_components/design-pattern-section';
import ExploreSection from '@/app/_components/explore-section';
import FeatureSection from '@/app/_components/feature-section';
import Footer from '@/app/_components/footer';
import HeroSection from '@/app/_components/hero-section';
import InspirationSection from '@/app/_components/inspiration-section';
import Navbar from '@/app/_components/navbar';
import NeverRunOutSection from '@/app/_components/never-run-out-section';
import ProductSection from '@/app/_components/product-section';
import UserSayingsSection from '@/app/_components/user-sayings-section';

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ProductSection />
        <FeatureSection />
        <DesignPatternSection />
        <ExploreSection />
        <InspirationSection />
        <UserSayingsSection />
        <NeverRunOutSection />
      </main>
        <Footer />
    </div>
  );
};

export default LandingPage;
