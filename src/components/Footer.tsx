import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold gradient-text mb-4">{t('footer.company')}</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex items-center space-x-2 text-accent">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{t('footer.emergency')}</span>
            </div>
          </div>

          {/* Contact Information */}
          <div className="animate-slide-up">
            <h4 className="text-lg font-semibold mb-4">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm">{t('footer.address1')}</p>
                  <p className="text-sm text-muted-foreground">{t('footer.address2')}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent" />
                <p className="text-sm">(313) 555-0199</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent" />
                <p className="text-sm">info@autopro-services.com</p>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-lg font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{t('footer.service.detailing')}</li>
              <li>{t('footer.service.tuning')}</li>
              <li>{t('footer.service.paint')}</li>
              <li>{t('footer.service.electrical')}</li>
              <li>{t('footer.service.brake')}</li>
              <li>{t('footer.service.maintenance')}</li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-lg font-semibold mb-4">{t('footer.hours')}</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('footer.hours.weekday')}</span>
                <span>{t('footer.hours.weekdayTime')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('footer.hours.saturday')}</span>
                <span>{t('footer.hours.saturdayTime')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('footer.hours.sunday')}</span>
                <span className="text-accent">{t('footer.hours.sundayTime')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            {t('footer.copyright')}{' '}
            <a 
              href="https://uslocaldirectory.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors underline"
            >
              US Local Directory
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;