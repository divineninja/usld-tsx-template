import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench, Shield, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleGetQuote = () => {
    navigate('/quote');
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/60" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {t('hero.title')}
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              variant="cta" 
              size="lg" 
              onClick={handleGetQuote}
              className="text-lg px-8 py-6"
            >
              {t('hero.cta')} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="automotive" 
              size="lg" 
              onClick={scrollToServices}
              className="text-lg px-8 py-6"
            >
              {t('hero.learn')}
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up">
            <div className="flex items-center justify-center space-x-3 p-4 rounded-lg bg-card/50 backdrop-blur-sm hover-lift">
              <Wrench className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="font-semibold">Expert Technicians</p>
                <p className="text-sm text-muted-foreground">Certified professionals</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3 p-4 rounded-lg bg-card/50 backdrop-blur-sm hover-lift">
              <Shield className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="font-semibold">Quality Guarantee</p>
                <p className="text-sm text-muted-foreground">100% satisfaction</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3 p-4 rounded-lg bg-card/50 backdrop-blur-sm hover-lift">
              <Clock className="h-8 w-8 text-accent" />
              <div className="text-left">
                <p className="font-semibold">Fast Service</p>
                <p className="text-sm text-muted-foreground">Quick turnaround</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;