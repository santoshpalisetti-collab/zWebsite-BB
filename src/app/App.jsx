import { AnnouncementBar } from '../components/layout/SiteHeader.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import HeroSection from '../components/sections/HeroSection.jsx'
import BrandStorySection from '../components/sections/BrandStorySection.jsx'
import PurposeSection from '../components/sections/PurposeSection.jsx'
import { TickerSection } from '../components/sections/TickerSection.jsx'
import { ProductShowcaseSection } from '../components/sections/ProductShowcaseSection.jsx'
import { TestimonialsSection } from '../components/sections/TestimonialsSection.jsx'
import { FeaturedProductSection } from '../components/sections/FeaturedProductSection.jsx'
import FaqCommunitySection from '../components/sections/FaqCommunitySection.jsx'

export default function App() {
  return (
    <div id="top" className="site-shell">
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <HeroSection />
        <BrandStorySection />
        <PurposeSection />
        <TickerSection />
        <ProductShowcaseSection />
        <TestimonialsSection />
        <FeaturedProductSection />
        <FaqCommunitySection />
      </main>
      <SiteFooter />
    </div>
  )
}
