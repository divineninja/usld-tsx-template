import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Wrench, Palette, Zap, Shield, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleGetQuote = () => {
    navigate('/quote');
  };

  const services = [
    {
      icon: Car,
      title: t('services.detailing.title'),
      description: t('services.detailing.desc'),
      features: ["Paint correction", "Ceramic coating", "Interior protection", "Wheel care"]
    },
    {
      icon: Wrench,
      title: t('services.tuning.title'),
      description: t('services.tuning.desc'),
      features: ["ECU tuning", "Turbo upgrades", "Exhaust systems", "Cold air intakes"]
    },
    {
      icon: Palette,
      title: t('services.paint.title'),
      description: t('services.paint.desc'),
      features: ["Custom paint jobs", "Vinyl wrapping", "Graphics design", "Paint protection"]
    },
    {
      icon: Zap,
      title: t('services.electrical.title'),
      description: t('services.electrical.desc'),
      features: ["Diagnostic scanning", "Wiring repair", "Battery service", "Lighting upgrades"]
    },
    {
      icon: Shield,
      title: t('services.brake.title'),
      description: t('services.brake.desc'),
      features: ["Brake pad replacement", "Rotor service", "Fluid exchange", "Safety inspection"]
    },
    {
      icon: Settings,
      title: t('services.maintenance.title'),
      description: t('services.maintenance.desc'),
      features: ["Oil changes", "Filter replacement", "Tire service", "Fluid checks"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover-lift animate-slide-up bg-card/80 backdrop-blur-sm border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 rounded-lg bg-accent/20">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center animate-scale-in">
          <Button 
            variant="cta" 
            size="lg" 
            onClick={handleGetQuote}
            className="text-lg px-8 py-6"
          >
            Request Service Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;