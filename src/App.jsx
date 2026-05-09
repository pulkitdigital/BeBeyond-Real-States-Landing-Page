import "@/App.css";
import { MinimalNavbar } from "@/components/MinimalNavbar";
import { ClassicHero } from "@/components/ClassicHero";
import { ArtisticShowcase } from "@/components/ArtisticShowcase";
import { CinematicStory } from "@/components/CinematicStory";
import { PremiumFeatures } from "@/components/PremiumFeatures";
import { ModernAmenities } from "@/components/ModernAmenities";
import { EditorialTestimonials } from "@/components/EditorialTestimonials";
import { DynamicGallery } from "@/components/DynamicGallery";
import { ImmersiveCTA } from "@/components/ImmersiveCTA";
import { ModernFooter } from "@/components/ModernFooter";

function App() {
  return (
    <div className="App">
      <MinimalNavbar />
      <ClassicHero />
      <ArtisticShowcase />
      <CinematicStory />
      <PremiumFeatures />
      <ModernAmenities />
      <EditorialTestimonials />
      <DynamicGallery />
      <ImmersiveCTA />
      <ModernFooter />
    </div>
  );
}

export default App;
