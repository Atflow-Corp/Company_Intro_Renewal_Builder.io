import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Heart,
  Brain,
  Users,
  Stethoscope,
  Lightbulb,
  Target,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Activity,
  Sparkles,
  Shield,
  Zap,
  Bot,
  MessageCircle,
  Cpu,
  Search,
  Smile,
  TrendingUp,
  Code,
  Database,
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">AtFlow</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/about"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <a
                href="#services"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Services
              </a>
              <a
                href="#products"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Products
              </a>
              <a
                href="#team"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Expertise
              </a>
              <Button>Contact Us</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-background via-secondary/30 to-accent/10">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 text-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              Digital Healthcare Innovation from Seoul
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              Enhancing Mental Care Through Flow
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              We create emotionally intelligent services that help people
              reflect, regulate, and grow—especially in times of mental and
              emotional strain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="text-lg px-8 py-6">
                Discover Purple Whale
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  Learn About Our Mission
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Flow State */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                The Power of Flow State
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                AtFlow comes from the concept of 'flow' state—when a person is
                totally immersed in a task. In flow, people don't notice time
                passing, they don't judge their efforts, and remain completely
                focused.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We combine UX design, psychology, and subtle digital
                interventions to build tools that make mental care more
                approachable and sustainable for everyone.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Brain className="w-8 h-8 text-primary" />
                  <span className="text-foreground font-medium">
                    Psychology-Driven
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Heart className="w-8 h-8 text-accent" />
                  <span className="text-foreground font-medium">
                    Emotionally Intelligent
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-atflow-teal" />
                  <span className="text-foreground font-medium">
                    User-Focused
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-8 h-8 text-atflow-mint" />
                  <span className="text-foreground font-medium">
                    Safe & Secure
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="w-64 h-64 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity className="w-24 h-24 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Our Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We help companies enhance their healthcare products through expert
              UX design and develop our own innovative solutions for mental
              wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">UX Consulting</CardTitle>
                <CardDescription className="text-lg">
                  We help other healthcare companies enhance their user
                  experience with expert design guidance.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Healthcare product UX audits
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    User journey optimization
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Accessibility improvements
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Digital intervention design
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">In-House Products</CardTitle>
                <CardDescription className="text-lg">
                  We develop and maintain innovative healthcare solutions
                  focused on mental wellness.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Purple Whale (Somatic Symptom Disorder)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Research Flow (eCRF Platform)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Mental health tracking tools
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                    Clinical research platforms
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Purple Whale Spotlight */}
      <section id="products" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="bg-gradient-to-br from-accent/20 to-primary/20 rounded-3xl p-12 text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-accent to-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Heart className="w-16 h-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Purple Whale
                  </h3>
                  <p className="text-muted-foreground">
                    Innovative solution for somatic symptom disorder management
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Badge variant="secondary" className="mb-4">
                <Zap className="w-4 h-4 mr-2" />
                Signature Product
              </Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Purple Whale: Transforming Mental Care
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our flagship product addresses somatic symptom disorder through
                innovative digital interventions. Purple Whale combines
                evidence-based psychology with intuitive design to help users
                understand and manage their symptoms effectively.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Brain className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Evidence-Based Approach
                    </h4>
                    <p className="text-muted-foreground">
                      Built on proven psychological frameworks and clinical
                      research
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Compassionate Design
                    </h4>
                    <p className="text-muted-foreground">
                      User interface designed for sensitivity and emotional
                      safety
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Real-Time Support
                    </h4>
                    <p className="text-muted-foreground">
                      Continuous monitoring and adaptive interventions
                    </p>
                  </div>
                </div>
              </div>
              <Button size="lg" className="text-lg">
                Learn More About Purple Whale
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Team */}
      <section id="team" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              Expert Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our multidisciplinary team brings together expertise from UX
              design, product management, development, and medical fields to
              create impactful healthcare solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">UX Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Human-centered design expertise focused on healthcare
                  accessibility and emotional intelligence.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">Product Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Strategic product vision and roadmap development for
                  healthcare innovation.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-atflow-teal" />
                </div>
                <CardTitle className="text-xl">Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Full-stack development with expertise in secure, scalable
                  healthcare applications.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-mint/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Stethoscope className="w-8 h-8 text-atflow-mint" />
                </div>
                <CardTitle className="text-xl">Medical</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Clinical expertise ensuring medical accuracy and
                  evidence-based approaches.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <section className="py-20 px-4 bg-foreground text-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Ready to Enhance Your Healthcare UX?
              </h2>
              <p className="text-xl text-background/80 mb-8 leading-relaxed">
                Let's discuss how AtFlow can help improve your healthcare
                product's user experience or explore our innovative mental care
                solutions.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Seoul, South Korea</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>contact@atflow.co.kr</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+82 (0)2 XXXX XXXX</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg mb-4 bg-background text-foreground hover:bg-background/90"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg border-background/30 text-background hover:bg-background/10"
              >
                Download Company Brochure
              </Button>
            </div>
          </div>

          <div className="border-t border-background/20 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">AtFlow Co., Ltd.</span>
            </div>
            <div className="flex space-x-6">
              <Github className="w-6 h-6 hover:text-primary cursor-pointer transition-colors" />
              <Linkedin className="w-6 h-6 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="text-center mt-8 text-background/60">
            <p>
              &copy; 2024 AtFlow Co., Ltd. All rights reserved. Enhancing mental
              care through flow.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
