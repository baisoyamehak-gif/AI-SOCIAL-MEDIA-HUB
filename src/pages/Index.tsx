import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import Footer from "@/components/Footer";
import { MessageSquare, Hash, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      <section id="features" className="py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              title="Generate Captions"
              description="AI-powered engaging captions"
              icon={MessageSquare}
              placeholder="Enter your topic or idea..."
              buttonText="Generate Caption"
              type="caption"
            />
            
            <FeatureCard
              title="Generate Hashtags"
              description="Trending hashtags for reach"
              icon={Hash}
              placeholder="Describe your content..."
              buttonText="Generate Hashtags"
              type="hashtag"
            />
            
            <FeatureCard
              title="Get Trends"
              description="Latest social media trends"
              icon={TrendingUp}
              placeholder="Enter your niche or industry..."
              buttonText="Get Trends"
              type="trends"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
