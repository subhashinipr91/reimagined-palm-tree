import { Leaf, Shield, Heart, Users, Globe, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Natural Healing',
      description: 'Authentically prepared Siddha & herbal formulations using premium-quality natural ingredients.',
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'Hygienic manufacturing standards with consistent formulation quality.',
    },
    {
      icon: Heart,
      title: 'Traditional Wisdom',
      description: 'Time-tested Siddha principles refined for modern wellness needs.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Transparent and ethical in all practices.',
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/10" />
          <div className="luxury-container relative">
            <div className="max-w-3xl">
              <h1 className="luxury-heading mb-6">About Crescent Siddha Pharma</h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Rooted in centuries-old Siddha traditions, we blend ancient wisdom with modern 
                scientific rigor to deliver authentic herbal formulations for contemporary wellness needs.
              </p>
              <Link to="/shop">
                <Button size="lg" className="px-8">
                  Explore Our Products
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="luxury-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="luxury-subheading mb-6">Our Heritage</h2>
                <p className="text-muted-foreground mb-6">
                  Crescent Siddha Pharma was founded on the principle of preserving and sharing the profound 
                  wisdom of Siddha medicine—a 5,000-year-old healing tradition from South India. Our 
                  formulations are rooted in ancient texts and perfected through generations of practice.
                </p>
                <p className="text-muted-foreground mb-6">
                  We honor traditional knowledge while embracing modern quality standards, ensuring each 
                  product maintains the potency and efficacy that defines authentic Siddha medicine.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                    <p className="font-medium">Global Reach</p>
                    <p className="text-sm text-muted-foreground">Serving customers worldwide</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <p className="font-medium">Certified Quality</p>
                    <p className="text-sm text-muted-foreground">ISO & GMP certified facilities</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/cv.jpg"
                  alt="Traditional Siddha medicine preparation"
                  className="w-full h-[500px] object-cover rounded-lg shadow-xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-background p-6 rounded-lg shadow-lg border border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                    <span className="font-medium">Since 2010</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Delivering authentic Siddha formulations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary/20">
          <div className="luxury-container">
            <div className="text-center mb-16">
              <h2 className="luxury-subheading mb-4">Our Core Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                These guiding principles shape everything we do, from sourcing ingredients to 
                formulating products and serving our community.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="bg-background p-8 text-center luxury-card">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Range */}
        <section className="py-20">
          <div className="luxury-container">
            <div className="text-center mb-16">
              <h2 className="luxury-subheading mb-4">Our Product Range</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Crescent Siddha Pharma offers a wide range of Siddha and herbal formulations, 
                developed to support overall wellness and specific health needs.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="font-serif text-xl">Traditional Formulations</h3>
                  <p className="text-muted-foreground">
                    Authentically prepared medicines following classical Siddha texts, using time-tested 
                    combinations of herbs and minerals for targeted therapeutic benefits.
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-center gap-2">
                      • Classical preparations with proven efficacy
                    </li>
                    <li className="flex items-center gap-2">
                      • Premium-quality natural ingredients
                    </li>
                    <li className="flex items-center gap-2">
                      • Traditional manufacturing methods
                    </li>
                    <li className="flex items-center gap-2">
                      • Safe and reliable products
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h3 className="font-serif text-xl">Modern Adaptations</h3>
                  <p className="text-muted-foreground">
                    Contemporary interpretations of traditional formulations, designed for modern 
                    lifestyles while maintaining the core therapeutic principles.
                  </p>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li className="flex items-center gap-2">
                      • Enhanced bioavailability formats
                    </li>
                    <li className="flex items-center gap-2">
                      • Convenient dosage forms
                    </li>
                    <li className="flex items-center gap-2">
                      • Scientifically validated efficacy
                    </li>
                    <li className="flex items-center gap-2">
                      • Stringent quality control
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&h=600&fit=crop"
                  alt="Quality manufacturing"
                  className="w-full h-[400px] object-cover rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="luxury-container">
            <h2 className="luxury-subheading text-center mb-16">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-3">
                <Globe className="h-8 w-8 mx-auto" />
                <p className="text-primary-foreground/90">Authentic Siddha & herbal formulations</p>
              </div>
              <div className="text-center space-y-3">
                <Leaf className="h-8 w-8 mx-auto" />
                <p className="text-primary-foreground/90">Premium-quality natural ingredients</p>
              </div>
              <div className="text-center space-y-3">
                <Shield className="h-8 w-8 mx-auto" />
                <p className="text-primary-foreground/90">Hygienic manufacturing standards</p>
              </div>
              <div className="text-center space-y-3">
                <Users className="h-8 w-8 mx-auto" />
                <p className="text-primary-foreground/90">Experienced formulation specialists</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}