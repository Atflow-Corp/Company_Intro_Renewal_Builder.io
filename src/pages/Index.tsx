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
import { LanguageToggle } from "@/components/LanguageToggle";
import { content, Language } from "@/lib/content";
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
  const [scrollY, setScrollY] = useState(0);
  const [language, setLanguage] = useState<Language>("ko");

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = content[language];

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
                {t.nav.about}
              </Link>
              <a
                href="#services"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.services}
              </a>
              <a
                href="#products"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.products}
              </a>
              <a
                href="#team"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {t.nav.expertise}
              </a>
              <Button>{t.nav.contact}</Button>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageToggle
                currentLanguage={language}
                onLanguageChange={setLanguage}
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-background via-secondary/30 to-accent/10 relative overflow-hidden">
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 text-sm animate-pulse">
              <Sparkles className="w-4 h-4 mr-2" />
              {t.hero.badge}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="text-lg px-8 py-6 hover:scale-105 transition-transform duration-300"
              >
                {t.hero.cta1}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link to="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 hover:scale-105 transition-transform duration-300"
                >
                  {t.hero.cta2}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div
          className="absolute top-20 left-20 opacity-30"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        >
          <div className="w-40 h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full animate-pulse"></div>
        </div>
        <div
          className="absolute top-40 right-20 opacity-20"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        >
          <Cpu
            className="w-24 h-24 text-primary animate-spin"
            style={{ animationDuration: "20s" }}
          />
        </div>
        <div
          className="absolute bottom-20 left-1/2 opacity-25"
          style={{
            transform: `translateX(-50%) translateY(${scrollY * 0.15}px)`,
          }}
        >
          <Bot className="w-16 h-16 text-accent animate-bounce" />
        </div>
        <div
          className="absolute top-1/2 right-10 opacity-30"
          style={{
            transform: `translateY(-50%) translateX(${scrollY * 0.1}px)`,
          }}
        >
          <div className="w-32 h-32 border-2 border-primary/30 rounded-full animate-pulse"></div>
        </div>
      </section>

      {/* About Flow State */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                {t.about.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t.about.description1}
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {t.about.description2}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <Brain className="w-8 h-8 text-primary" />
                  <span className="text-foreground font-medium">
                    {t.about.features.psychology}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Heart className="w-8 h-8 text-accent" />
                  <span className="text-foreground font-medium">
                    {t.about.features.emotional}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-8 h-8 text-atflow-teal" />
                  <span className="text-foreground font-medium">
                    {t.about.features.userFocused}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-8 h-8 text-atflow-mint" />
                  <span className="text-foreground font-medium">
                    {t.about.features.secure}
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 h-96 flex items-center justify-center relative overflow-hidden">
                <div
                  className="w-64 h-64 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 animate-pulse"
                  style={{ transform: `scale(${1 + scrollY * 0.0001})` }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Activity
                    className="w-24 h-24 text-primary animate-pulse"
                    style={{ transform: `rotate(${scrollY * 0.1}deg)` }}
                  />
                </div>

                {/* Floating Data Points */}
                <div className="absolute top-4 left-4 opacity-40">
                  <div className="flex items-center space-x-1 text-xs text-primary">
                    <Database className="w-3 h-3" />
                    <span>AI Processing</span>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 opacity-40">
                  <div className="flex items-center space-x-1 text-xs text-accent">
                    <Brain className="w-3 h-3" />
                    <span>Neural Networks</span>
                  </div>
                </div>
                <div className="absolute top-1/2 left-4 opacity-40">
                  <div className="flex items-center space-x-1 text-xs text-atflow-teal">
                    <Code className="w-3 h-3" />
                    <span>ML Models</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Technology Experiments */}
      <section
        id="ai-tech"
        className="py-20 px-4 bg-gradient-to-br from-atflow-navy/5 to-primary/5 relative overflow-hidden"
      >
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              <Bot className="w-4 h-4 mr-2" />
              {t.aiTech.badge}
            </Badge>
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              {t.aiTech.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.aiTech.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Emotion Labeling System */}
            <Card className="group hover:scale-105 transition-all duration-500 border-2 hover:border-primary/50 bg-background/80 backdrop-blur">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl flex items-center">
                  {t.aiTech.emotionLabeling.title}
                  <Badge variant="outline" className="ml-3 text-xs">
                    BETA
                  </Badge>
                </CardTitle>
                <CardDescription className="text-lg">
                  {t.aiTech.emotionLabeling.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
                    <p className="text-sm text-muted-foreground mb-2">
                      {language === "ko" ? "입력 예시:" : "Example:"}
                    </p>
                    <p className="text-foreground">
                      {t.aiTech.emotionLabeling.example}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="text-xs">
                      😟 {t.aiTech.emotionLabeling.emotions.anxiety}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      😔 {t.aiTech.emotionLabeling.emotions.disappointment}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      💪 {t.aiTech.emotionLabeling.emotions.growth}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <TrendingUp className="w-4 h-4" />
                    <span>{t.aiTech.emotionLabeling.accuracy}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comfort Guide Tool */}
            <Card className="group hover:scale-105 transition-all duration-500 border-2 hover:border-accent/50 bg-background/80 backdrop-blur">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-atflow-mint/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-2xl flex items-center">
                  {t.aiTech.comfortGuide.title}
                  <Badge variant="outline" className="ml-3 text-xs">
                    LIVE
                  </Badge>
                </CardTitle>
                <CardDescription className="text-lg">
                  {t.aiTech.comfortGuide.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-accent">
                    <p className="text-sm text-muted-foreground mb-2">
                      {language === "ko" ? "상황 분���:" : "Situation:"}
                    </p>
                    <p className="text-foreground">
                      {t.aiTech.comfortGuide.situation}
                    </p>
                  </div>
                  <div className="space-y-2">
                    {t.aiTech.comfortGuide.suggestions.map(
                      (suggestion, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                          <p className="text-sm text-foreground">
                            {suggestion}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Demo Section */}
          <div className="relative">
            <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-atflow-teal/10 rounded-3xl p-8 border border-primary/20">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {t.aiTech.demo.title}
                </h3>
                <p className="text-muted-foreground">
                  {t.aiTech.demo.subtitle}
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <textarea
                    className="w-full h-32 p-4 rounded-lg border border-border bg-background/50 backdrop-blur resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                    placeholder={t.aiTech.demo.placeholder}
                  />
                  <Button className="absolute bottom-4 right-4">
                    <Search className="w-4 h-4 mr-2" />
                    {t.aiTech.demo.analyze}
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-background/70 rounded-lg border border-border/50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-muted-foreground">
                      {t.aiTech.demo.results}
                    </span>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-100"></div>
                      <div className="w-2 h-2 bg-atflow-teal rounded-full animate-pulse delay-200"></div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="animate-pulse">
                      😊 {t.aiTech.demo.sampleResults.excitement}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="animate-pulse delay-100"
                    >
                      😰 {t.aiTech.demo.sampleResults.anxiety}
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="animate-pulse delay-200"
                    >
                      💪 {t.aiTech.demo.sampleResults.motivation}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Tech Elements */}
          <div className="absolute top-10 left-10 opacity-20">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-transparent rounded-full animate-pulse"></div>
          </div>
          <div className="absolute bottom-10 right-10 opacity-20">
            <div className="w-24 h-24 bg-gradient-to-br from-accent to-transparent rounded-full animate-pulse delay-1000"></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              {t.services.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">
                  {t.services.consulting.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {t.services.consulting.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {t.services.consulting.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">
                  {t.services.inHouse.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {t.services.inHouse.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  {t.services.inHouse.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tech Innovation Showcase */}
      <section className="py-20 px-4 bg-gradient-to-br from-atflow-navy/10 to-primary/5 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              {t.techShowcase.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.techShowcase.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Real-time Emotion Detection */}
            <Card className="group hover:scale-105 transition-all duration-500 bg-background/80 backdrop-blur border border-primary/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:animate-spin">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg">
                  {t.techShowcase.realTimeEmotion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {t.techShowcase.realTimeEmotion.emotions.joy}
                    </span>
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent animate-pulse"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {t.techShowcase.realTimeEmotion.emotions.anxiety}
                    </span>
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-atflow-teal animate-pulse delay-100"
                        style={{ width: "45%" }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {t.techShowcase.realTimeEmotion.emotions.focus}
                    </span>
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-atflow-teal to-primary animate-pulse delay-200"
                        style={{ width: "88%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Conversation */}
            <Card className="group hover:scale-105 transition-all duration-500 bg-background/80 backdrop-blur border border-accent/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-atflow-mint/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <MessageCircle className="w-8 h-8 text-accent group-hover:animate-bounce" />
                </div>
                <CardTitle className="text-lg">
                  {t.techShowcase.aiConversation.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs">
                  <div className="bg-primary/10 rounded-lg p-2 text-right">
                    <span>{t.techShowcase.aiConversation.userMessage}</span>
                  </div>
                  <div className="bg-accent/10 rounded-lg p-2">
                    <span>{t.techShowcase.aiConversation.aiResponse}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <div className="w-1 h-1 bg-accent rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-accent rounded-full animate-pulse delay-100"></div>
                    <div className="w-1 h-1 bg-accent rounded-full animate-pulse delay-200"></div>
                    <span className="text-xs ml-2">
                      {t.techShowcase.aiConversation.processing}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Processing */}
            <Card className="group hover:scale-105 transition-all duration-500 bg-background/80 backdrop-blur border border-atflow-teal/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-atflow-teal/20 to-atflow-mint/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Database className="w-8 h-8 text-atflow-teal group-hover:animate-pulse" />
                </div>
                <CardTitle className="text-lg">
                  {t.techShowcase.dataProcessing.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {t.techShowcase.dataProcessing.stats.conversations}
                    </span>
                    <span className="text-foreground font-mono">1,247,392</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {t.techShowcase.dataProcessing.stats.patterns}
                    </span>
                    <span className="text-foreground font-mono">98.7%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {t.techShowcase.dataProcessing.stats.responseTime}
                    </span>
                    <span className="text-foreground font-mono">0.3초</span>
                  </div>
                  <div className="w-full h-1 bg-muted rounded-full overflow-hidden mt-3">
                    <div className="h-full bg-gradient-to-r from-atflow-teal to-primary animate-pulse"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Flow Visualization */}
          <div className="relative bg-gradient-to-r from-primary/5 via-accent/5 to-atflow-teal/5 rounded-3xl p-8 border border-primary/10">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                {t.techShowcase.flowVisualization.title}
              </h3>
              <p className="text-muted-foreground">
                {t.techShowcase.flowVisualization.subtitle}
              </p>
            </div>

            <div className="flex justify-center items-center space-x-8">
              <div className="text-center">
                <div
                  className="w-24 h-24 rounded-full border-4 border-primary/30 flex items-center justify-center relative"
                  style={{
                    transform: `scale(${1 + Math.sin(Date.now() * 0.001) * 0.1})`,
                  }}
                >
                  <span className="text-2xl font-bold text-primary">87%</span>
                  <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-20"></div>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {t.techShowcase.flowVisualization.flowIndex}
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                    style={{
                      width: `${75 + Math.sin(Date.now() * 0.002) * 15}%`,
                    }}
                  ></div>
                </div>
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-atflow-teal transition-all duration-1000"
                    style={{
                      width: `${60 + Math.cos(Date.now() * 0.0015) * 20}%`,
                    }}
                  ></div>
                </div>
                <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-atflow-teal to-primary transition-all duration-1000"
                    style={{
                      width: `${80 + Math.sin(Date.now() * 0.0025) * 10}%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="text-center">
                <Activity
                  className="w-16 h-16 text-accent mx-auto animate-pulse"
                  style={{ transform: `rotate(${Date.now() * 0.01}deg)` }}
                />
                <p className="text-sm text-muted-foreground mt-2">
                  {t.techShowcase.flowVisualization.neuralActivity}
                </p>
              </div>
            </div>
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
                    {language === "ko"
                      ? "신체증상장애 관리를 위한 혁신적인 솔루션"
                      : "Innovative solution for somatic symptom disorder management"}
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <Badge variant="secondary" className="mb-4">
                <Zap className="w-4 h-4 mr-2" />
                {t.purpleWhale.badge}
              </Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                {t.purpleWhale.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t.purpleWhale.description}
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Brain className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t.purpleWhale.features.evidenceBased.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {t.purpleWhale.features.evidenceBased.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t.purpleWhale.features.compassionate.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {t.purpleWhale.features.compassionate.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Activity className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {t.purpleWhale.features.realTime.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {t.purpleWhale.features.realTime.description}
                    </p>
                  </div>
                </div>
              </div>
              <Button size="lg" className="text-lg">
                {t.purpleWhale.cta}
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
              {t.team.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.team.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card
              className="text-center hover:shadow-lg hover:scale-105 transition-all duration-500 group border-2 hover:border-primary/50"
              style={{
                transform: `translateY(${Math.sin(scrollY * 0.01) * 5}px)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  {t.team.expertise.uxDesign.title}
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {t.team.expertise.uxDesign.badge}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.team.expertise.uxDesign.description}
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200"></div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="text-center hover:shadow-lg hover:scale-105 transition-all duration-500 group border-2 hover:border-accent/50"
              style={{
                transform: `translateY(${Math.sin(scrollY * 0.01 + 1) * 5}px)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">
                  {t.team.expertise.productManagement.title}
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {t.team.expertise.productManagement.badge}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.team.expertise.productManagement.description}
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse delay-200"></div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="text-center hover:shadow-lg hover:scale-105 transition-all duration-500 group border-2 hover:border-atflow-teal/50"
              style={{
                transform: `translateY(${Math.sin(scrollY * 0.01 + 2) * 5}px)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-teal/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <Code className="w-8 h-8 text-atflow-teal" />
                </div>
                <CardTitle className="text-xl">
                  {t.team.expertise.aiDevelopment.title}
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {t.team.expertise.aiDevelopment.badge}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.team.expertise.aiDevelopment.description}
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-atflow-teal rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-atflow-teal rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-atflow-teal rounded-full animate-pulse delay-200"></div>
                </div>
              </CardContent>
            </Card>

            <Card
              className="text-center hover:shadow-lg hover:scale-105 transition-all duration-500 group border-2 hover:border-atflow-mint/50"
              style={{
                transform: `translateY(${Math.sin(scrollY * 0.01 + 3) * 5}px)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-mint/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                  <Stethoscope className="w-8 h-8 text-atflow-mint" />
                </div>
                <CardTitle className="text-xl">
                  {t.team.expertise.medicalAi.title}
                </CardTitle>
                <Badge variant="outline" className="text-xs">
                  {t.team.expertise.medicalAi.badge}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.team.expertise.medicalAi.description}
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-atflow-mint rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-atflow-mint rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-atflow-mint rounded-full animate-pulse delay-200"></div>
                </div>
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
              <h2 className="text-4xl font-bold mb-6">{t.contact.title}</h2>
              <p className="text-xl text-background/80 mb-8 leading-relaxed">
                {t.contact.description}
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{t.contact.info.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>{t.contact.info.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>{t.contact.info.phone}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg mb-4 bg-background text-foreground hover:bg-background/90"
              >
                {t.contact.cta.consultation}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg border-background/30 text-background hover:bg-background/10"
              >
                {t.contact.cta.brochure}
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
            <p>{t.contact.footer}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
