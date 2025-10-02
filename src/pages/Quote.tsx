import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Send, Car, Phone, Mail, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Quote = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    vehicleYear: '',
    vehicleMake: '',
    vehicleModel: '',
    description: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();


    // post request to backend api
    fetch('/api/quotes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      console.log('Success:', data);
    })
    .catch((error) => {
      console.error('Error:', error);
    });

    // Simulate form submission
    toast({
      title: "Quote Request Submitted!",
      description: "We'll contact you within 24 hours with a detailed quote.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      vehicleYear: '',
      vehicleMake: '',
      vehicleModel: '',
      description: ''
    });
  };

  const services = [
    "Complete Auto Detailing",
    "Performance Tuning",
    "Custom Paint & Wraps",
    "Electrical Systems",
    "Brake & Safety",
    "General Maintenance",
    "Custom Restoration",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('quote.back')}
            </Button>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('quote.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('quote.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 animate-slide-up">
              <Card className="bg-card/80 backdrop-blur-sm border-border/50 h-fit">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>
                    Reach out to us directly or submit the form
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-medium">(313) 555-0199</p>
                      <p className="text-sm text-muted-foreground">Call for immediate assistance</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-medium">info@autopro-services.com</p>
                      <p className="text-sm text-muted-foreground">Email us anytime</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-medium mb-2 flex items-center">
                      <Car className="h-4 w-4 text-accent mr-2" />
                      Service Areas
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Detroit Metropolitan Area</li>
                      <li>• Oakland County</li>
                      <li>• Wayne County</li>
                      <li>• Macomb County</li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="font-medium mb-2">Response Time</h4>
                    <p className="text-sm text-muted-foreground">
                      We typically respond to quote requests within 24 hours. 
                      For urgent matters, please call us directly.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quote Form */}
            <div className="lg:col-span-2 animate-scale-in">
              <Card className="bg-card/80 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 text-accent mr-2" />
                    Service Quote Request
                  </CardTitle>
                  <CardDescription>
                    Please provide detailed information to help us give you an accurate quote
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t('quote.name')} *</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder={t('quote.name')}
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">{t('quote.email')} *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder={t('quote.email')}
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t('quote.phone')} *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="(555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="service">{t('quote.service')} *</Label>
                        <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder={t('quote.service.placeholder')} />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service} value={service}>
                                {service}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Vehicle Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium border-b border-border pb-2">{t('quote.vehicle')}</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="vehicleYear">Year</Label>
                          <Input
                            id="vehicleYear"
                            type="text"
                            placeholder="2020"
                            value={formData.vehicleYear}
                            onChange={(e) => handleInputChange('vehicleYear', e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="vehicleMake">Make</Label>
                          <Input
                            id="vehicleMake"
                            type="text"
                            placeholder="Toyota"
                            value={formData.vehicleMake}
                            onChange={(e) => handleInputChange('vehicleMake', e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="vehicleModel">Model</Label>
                          <Input
                            id="vehicleModel"
                            type="text"
                            placeholder="Camry"
                            value={formData.vehicleModel}
                            onChange={(e) => handleInputChange('vehicleModel', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">{t('quote.message')}</Label>
                      <Textarea
                        id="description"
                        placeholder={t('quote.message.placeholder')}
                        className="min-h-[120px]"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="cta" 
                      size="lg" 
                      className="w-full text-lg py-6"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      {t('quote.submit')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;