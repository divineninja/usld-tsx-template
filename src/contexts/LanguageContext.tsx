import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.getQuote': 'Get Quote',
    
    // Hero Section
    'hero.title': 'Premium Automotive Services',
    'hero.subtitle': 'Professional car care with over 15 years of experience. Quality, reliability, and excellence in every service.',
    'hero.cta': 'Get Your Quote Today',
    'hero.learn': 'Learn More',
    
    // Services
    'services.title': 'Our Premium Services',
    'services.subtitle': 'Complete automotive solutions tailored to your vehicle\'s needs',
    'services.detailing.title': 'Auto Detailing',
    'services.detailing.desc': 'Professional exterior and interior detailing to restore your vehicle\'s pristine condition.',
    'services.tuning.title': 'Performance Tuning',
    'services.tuning.desc': 'Expert engine optimization and performance enhancements for maximum power and efficiency.',
    'services.paint.title': 'Custom Paint & Wraps',
    'services.paint.desc': 'Premium paint jobs and vinyl wraps to give your vehicle a unique, personalized look.',
    'services.electrical.title': 'Electrical Systems',
    'services.electrical.desc': 'Complete electrical diagnostics and repairs for all vehicle electronic components.',
    'services.brake.title': 'Brake Service',
    'services.brake.desc': 'Professional brake inspection, repair, and replacement for optimal safety and performance.',
    'services.maintenance.title': 'General Maintenance',
    'services.maintenance.desc': 'Comprehensive maintenance services to keep your vehicle running smoothly year-round.',
    
    // Gallery
    'gallery.title': 'Our Work Gallery',
    'gallery.subtitle': 'See the quality and craftsmanship in our completed projects',
    
    // About
    'about.title': 'About AutoPro Services',
    'about.subtitle': 'Your trusted automotive partner since 2009',
    'about.description': 'With over 15 years of experience in the automotive industry, AutoPro Services has built a reputation for excellence, reliability, and outstanding customer service. Our team of certified technicians uses state-of-the-art equipment and premium materials to ensure your vehicle receives the best care possible.',
    'about.experience': 'Years Experience',
    'about.customers': 'Happy Customers',
    'about.projects': 'Completed Projects',
    'about.why.title': 'Why Choose AutoPro Services?',
    'about.certified': 'Certified Technicians',
    'about.certified.desc': 'Our team consists of highly trained and certified automotive professionals.',
    'about.equipment': 'State-of-the-art Equipment',
    'about.equipment.desc': 'We use the latest diagnostic tools and equipment for precise service.',
    'about.guarantee': 'Service Guarantee',
    'about.guarantee.desc': 'We stand behind our work with comprehensive service warranties.',
    'about.support': '24/7 Emergency Support',
    'about.support.desc': 'Round-the-clock emergency assistance when you need it most.',
    
    // Footer
    'footer.company': 'AutoPro Services',
    'footer.description': 'Your trusted automotive service partner delivering premium quality services with over 15 years of experience.',
    'footer.emergency': '24/7 Emergency Service',
    'footer.contact': 'Contact Info',
    'footer.services': 'Our Services',
    'footer.hours': 'Business Hours',
    'footer.address1': '1247 Automotive Drive',
    'footer.address2': 'Detroit, MI 48201',
    'footer.service.detailing': '• Auto Detailing',
    'footer.service.tuning': '• Performance Tuning',
    'footer.service.paint': '• Custom Paint & Wraps',
    'footer.service.electrical': '• Electrical Systems',
    'footer.service.brake': '• Brake Service',
    'footer.service.maintenance': '• General Maintenance',
    'footer.hours.weekday': 'Mon - Fri',
    'footer.hours.weekdayTime': '8AM - 6PM',
    'footer.hours.saturday': 'Saturday',
    'footer.hours.saturdayTime': '9AM - 4PM',
    'footer.hours.sunday': 'Sunday',
    'footer.hours.sundayTime': 'Emergency',
    'footer.copyright': '2025 AutoPro Services. All Rights Reserved. | Designed and Managed by',
    
    // Quote Form
    'quote.title': 'Request Your Quote',
    'quote.subtitle': 'Get a personalized quote for your automotive service needs',
    'quote.name': 'Full Name',
    'quote.email': 'Email Address',
    'quote.phone': 'Phone Number',
    'quote.service': 'Service Needed',
    'quote.service.placeholder': 'Select a service',
    'quote.vehicle': 'Vehicle Information',
    'quote.vehicle.placeholder': 'e.g., 2020 Honda Civic',
    'quote.message': 'Additional Details',
    'quote.message.placeholder': 'Tell us more about your service needs...',
    'quote.submit': 'Request Quote',
    'quote.back': 'Back to Home',
  },
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.gallery': 'Galería',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.getQuote': 'Cotizar',
    
    // Hero Section
    'hero.title': 'Servicios Automotrices Premium',
    'hero.subtitle': 'Cuidado profesional de automóviles con más de 15 años de experiencia. Calidad, confiabilidad y excelencia en cada servicio.',
    'hero.cta': 'Obtén tu Cotización Hoy',
    'hero.learn': 'Conoce Más',
    
    // Services
    'services.title': 'Nuestros Servicios Premium',
    'services.subtitle': 'Soluciones automotrices completas adaptadas a las necesidades de tu vehículo',
    'services.detailing.title': 'Detallado Automotriz',
    'services.detailing.desc': 'Detallado profesional exterior e interior para restaurar la condición prístina de tu vehículo.',
    'services.tuning.title': 'Afinación de Rendimiento',
    'services.tuning.desc': 'Optimización experta del motor y mejoras de rendimiento para máxima potencia y eficiencia.',
    'services.paint.title': 'Pintura y Wraps Personalizados',
    'services.paint.desc': 'Trabajos de pintura premium y wraps de vinilo para dar a tu vehículo un aspecto único y personalizado.',
    'services.electrical.title': 'Sistemas Eléctricos',
    'services.electrical.desc': 'Diagnóstico y reparaciones eléctricas completas para todos los componentes electrónicos del vehículo.',
    'services.brake.title': 'Servicio de Frenos',
    'services.brake.desc': 'Inspección, reparación y reemplazo profesional de frenos para seguridad y rendimiento óptimos.',
    'services.maintenance.title': 'Mantenimiento General',
    'services.maintenance.desc': 'Servicios de mantenimiento integral para mantener tu vehículo funcionando sin problemas todo el año.',
    
    // Gallery
    'gallery.title': 'Galería de Nuestro Trabajo',
    'gallery.subtitle': 'Mira la calidad y artesanía en nuestros proyectos completados',
    
    // About
    'about.title': 'Acerca de AutoPro Services',
    'about.subtitle': 'Tu socio automotriz de confianza desde 2009',
    'about.description': 'Con más de 15 años de experiencia en la industria automotriz, AutoPro Services ha construido una reputación de excelencia, confiabilidad y servicio al cliente excepcional. Nuestro equipo de técnicos certificados utiliza equipos de última generación y materiales premium para asegurar que tu vehículo reciba el mejor cuidado posible.',
    'about.experience': 'Años de Experiencia',
    'about.customers': 'Clientes Satisfechos',
    'about.projects': 'Proyectos Completados',
    'about.why.title': '¿Por qué elegir AutoPro Services?',
    'about.certified': 'Técnicos Certificados',
    'about.certified.desc': 'Nuestro equipo está compuesto por profesionales automotrices altamente capacitados y certificados.',
    'about.equipment': 'Equipos de Última Generación',
    'about.equipment.desc': 'Utilizamos las herramientas de diagnóstico y equipos más recientes para un servicio preciso.',
    'about.guarantee': 'Garantía de Servicio',
    'about.guarantee.desc': 'Respaldamos nuestro trabajo con garantías de servicio integrales.',
    'about.support': 'Soporte de Emergencia 24/7',
    'about.support.desc': 'Asistencia de emergencia las 24 horas cuando más lo necesites.',
    
    // Footer
    'footer.company': 'AutoPro Services',
    'footer.description': 'Tu socio de servicios automotrices de confianza que brinda servicios de calidad premium con más de 15 años de experiencia.',
    'footer.emergency': 'Servicio de Emergencia 24/7',
    'footer.contact': 'Información de Contacto',
    'footer.services': 'Nuestros Servicios',
    'footer.hours': 'Horarios de Atención',
    'footer.address1': '1247 Automotive Drive',
    'footer.address2': 'Detroit, MI 48201',
    'footer.service.detailing': '• Detallado Automotriz',
    'footer.service.tuning': '• Afinación de Rendimiento',
    'footer.service.paint': '• Pintura y Wraps Personalizados',
    'footer.service.electrical': '• Sistemas Eléctricos',
    'footer.service.brake': '• Servicio de Frenos',
    'footer.service.maintenance': '• Mantenimiento General',
    'footer.hours.weekday': 'Lun - Vie',
    'footer.hours.weekdayTime': '8AM - 6PM',
    'footer.hours.saturday': 'Sábado',
    'footer.hours.saturdayTime': '9AM - 4PM',
    'footer.hours.sunday': 'Domingo',
    'footer.hours.sundayTime': 'Emergencia',
    'footer.copyright': '2025 AutoPro Services. Todos los Derechos Reservados. | Diseñado y Administrado por',
    
    // Quote Form
    'quote.title': 'Solicita tu Cotización',
    'quote.subtitle': 'Obtén una cotización personalizada para tus necesidades de servicio automotriz',
    'quote.name': 'Nombre Completo',
    'quote.email': 'Correo Electrónico',
    'quote.phone': 'Número de Teléfono',
    'quote.service': 'Servicio Requerido',
    'quote.service.placeholder': 'Selecciona un servicio',
    'quote.vehicle': 'Información del Vehículo',
    'quote.vehicle.placeholder': 'ej., 2020 Honda Civic',
    'quote.message': 'Detalles Adicionales',
    'quote.message.placeholder': 'Cuéntanos más sobre tus necesidades de servicio...',
    'quote.submit': 'Solicitar Cotización',
    'quote.back': 'Volver al Inicio',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};