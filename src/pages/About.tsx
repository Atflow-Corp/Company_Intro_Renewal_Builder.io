import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Language } from "@/lib/content";
import {
  Activity,
  ArrowLeft,
  Brain,
  Heart,
  Users,
  Target,
  Lightbulb,
  Globe,
  Award,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const aboutContent = {
  ko: {
    nav: {
      backToHome: "홈으로 돌아가기",
    },
    hero: {
      badge: "서울 설립, 2023",
      title: "AtFlow 소개",
      subtitle:
        "혁신적인 UX 디자인과 증거 기반 디지털 개입을 통해 디지털 정신건강의 미래를 개척합니다.",
    },
    mission: {
      title: "우리의 미션",
      content:
        "감정적으로 지능적인 디자인과 증거 기반 디지털 개입을 통해 정신건강을 더 접근하기 쉽고, 친근하며, 효과적으로 만드는 것입니다. 기술이 사람들이 치유와 성장이 자연스럽게 일어나는 플로우 상태를 달성하도록 도와야 한다고 믿습니다.",
    },
    vision: {
      title: "우리의 비전",
      content:
        "정신건강 지원이 신중한 기술을 통해 일상생활에 완벽하게 통합되는 세상을 그립니다. 인간의 감정을 이해하고 각 개인의 여정에 적응하는 개인화되고 공감적인 케어를 제공하는 디지털 도구를 상상합니다.",
    },
    values: {
      title: "핵심 가치",
      subtitle:
        "이러한 원칙들이 제품 개발부터 고객 관계까지 우리가 하는 모든 일을 안내합니다.",
      empathyFirst: {
        title: "공감 우선",
        content:
          "모든 디자인 결정은 인간의 감정적 요구와 정신건강 과제에 대한 깊은 이해를 바탕으로 이루어집니다.",
      },
      evidenceBased: {
        title: "증거 기반",
        content:
          "우리의 모든 개입은 검증된 심리학적 연구와 임상 모범 사례에 기반합니다.",
      },
      collaborative: {
        title: "협력적",
        content:
          "의료 전문가, 연구자, 사용자와 긴밀히 협력하여 의미 있는 솔루션을 만듭니다.",
      },
      accessible: {
        title: "접근 가능",
        content:
          "위치, 배경, 기술적 전문성에 관계없이 모든 사람이 정신건강 케어를 이용할 수 있어야 합니다.",
      },
      excellence: {
        title: "우수성",
        content: "디자인, 개발, 임상 효과에서 최고 수준을 추구합니다.",
      },
      innovation: {
        title: "혁신",
        content:
          "더 나은 결과를 위해 기술과 인간 심리학을 통합하는 새로운 방법을 지속적으로 탐구합니다.",
      },
    },
    flowPhilosophy: {
      title: "정신건강에서 '플로우'가 중요한 이유",
      content1:
        "'플로우' 개념 - 완전한 몰입과 집중 상태 - 이 우리 접근법의 핵심입니다. 사람들이 플로우 상태에 있을 때, 불안이 줄어들고, 자신감이 증가하며, 자연스러운 웰빙감을 경험합니다.",
      content2:
        "우��� 제품은 사용자가 정신건강 여정에서 이러한 플로우 상태를 달성하도록 설계되었습니다. 마찰을 제거하고, 인지적 부하를 줄이며, 적절한 양의 안내를 제공함으로써 사람들이 더 자연스럽고 지속가능한 방식으로 정신건강에 참여하도록 돕습니다.",
      content3:
        "이 철학은 우리가 하는 모든 일에 확장됩니다 - 앱의 마이크로 인터랙션부터 전반적인 치료적 접근법까지. 사람들이 안전하고, 집중되며, 자연스럽게 과정에 참여할 때 치유가 가장 잘 일어난다고 믿습니다.",
    },
    teamCulture: {
      title: "우리의 팀 문화",
      subtitle:
        "정신건강 케어에서 의미 있는 변화를 만드는 것에 열정적인 다학제적 팀입니다.",
      collaborative: {
        title: "협력적",
        content:
          "UX 디자이너, 개발자, 제품 관리자, 의료 자문단이 모든 프로젝트에서 긴밀히 협력합니다.",
      },
      learningFocused: {
        title: "학습 중심",
        content:
          "사용자, 연구, 그리고 서로로부터 지속적으로 배워 정신건강 요구에 대한 이해를 향상시킵니다.",
      },
      purposeDriven: {
        title: "목적 중심",
        content:
          "모든 팀원은 사람들의 정신건강 여정에 실질적인 변화를 만들 기회에 동기부여를 받습니다.",
      },
    },
    cta: {
      title: "우리의 미션에 동참하세요",
      subtitle:
        "UX 개선을 원하는 헬스케어 조직이든 정신건강 솔루션에 관심이 있든, 연결되고 싶습니다.",
      contactUs: "문의하기",
      viewProducts: "제품 보기",
    },
  },
  en: {
    nav: {
      backToHome: "Back to Home",
    },
    hero: {
      badge: "Founded in Seoul, 2023",
      title: "About AtFlow",
      subtitle:
        "Pioneering the future of digital mental healthcare through innovative UX design and evidence-based digital interventions.",
    },
    mission: {
      title: "Our Mission",
      content:
        "To make mental healthcare more accessible, approachable, and effective through emotionally intelligent design and evidence-based digital interventions. We believe that technology should help people achieve flow states where healing and growth naturally occur.",
    },
    vision: {
      title: "Our Vision",
      content:
        "A world where mental health support is seamlessly integrated into daily life through thoughtful technology. We envision digital tools that understand human emotions and provide personalized, compassionate care that adapts to each individual's journey.",
    },
    values: {
      title: "Our Core Values",
      subtitle:
        "These principles guide everything we do, from product development to client relationships.",
      empathyFirst: {
        title: "Empathy First",
        content:
          "Every design decision is made with deep understanding of human emotional needs and mental health challenges.",
      },
      evidenceBased: {
        title: "Evidence-Based",
        content:
          "All our interventions are grounded in proven psychological research and clinical best practices.",
      },
      collaborative: {
        title: "Collaborative",
        content:
          "We work closely with healthcare professionals, researchers, and users to create meaningful solutions.",
      },
      accessible: {
        title: "Accessible",
        content:
          "Mental healthcare should be available to everyone, regardless of location, background, or technical expertise.",
      },
      excellence: {
        title: "Excellence",
        content:
          "We pursue the highest standards in design, development, and clinical effectiveness.",
      },
      innovation: {
        title: "Innovation",
        content:
          "We continuously explore new ways to integrate technology with human psychology for better outcomes.",
      },
    },
    flowPhilosophy: {
      title: "Why 'Flow' Matters in Mental Health",
      content1:
        "The concept of 'flow' - a state of complete immersion and focus - is central to our approach. When people are in flow, they experience reduced anxiety, increased confidence, and a natural sense of well-being.",
      content2:
        "Our products are designed to help users achieve these flow states during their mental health journey. By removing friction, reducing cognitive load, and providing just the right amount of guidance, we help people engage with their mental health in a more natural, sustainable way.",
      content3:
        "This philosophy extends to everything we do - from the micro-interactions in our apps to the overall therapeutic approach. We believe healing happens best when people feel safe, focused, and naturally engaged with the process.",
    },
    teamCulture: {
      title: "Our Team Culture",
      subtitle:
        "We're a multidisciplinary team passionate about creating meaningful change in mental healthcare through thoughtful design and technology.",
      collaborative: {
        title: "Collaborative",
        content:
          "Our UX designers, developers, product managers, and medical advisors work closely together on every project.",
      },
      learningFocused: {
        title: "Learning-Focused",
        content:
          "We continuously learn from users, research, and each other to improve our understanding of mental health needs.",
      },
      purposeDriven: {
        title: "Purpose-Driven",
        content:
          "Every team member is motivated by the opportunity to make a real difference in people's mental health journeys.",
      },
    },
    cta: {
      title: "Join Our Mission",
      subtitle:
        "Whether you're a healthcare organization looking to improve your UX or interested in our mental health solutions, we'd love to connect.",
      contactUs: "Contact Us",
      viewProducts: "View Our Products",
    },
  },
};

const About = () => {
  const [language, setLanguage] = useState<Language>("ko");
  const t = aboutContent[language];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">AtFlow</span>
            </Link>
            <div className="flex items-center space-x-4">
              <LanguageToggle
                currentLanguage={language}
                onLanguageChange={setLanguage}
              />
              <Link to="/">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {t.nav.backToHome}
                </Button>
              </Link>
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
              {t.hero.badge}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-3xl">{t.mission.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.mission.content}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Lightbulb className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-3xl">{t.vision.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t.vision.content}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              {t.values.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t.values.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.empathyFirst.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.empathyFirst.content}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.evidenceBased.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.evidenceBased.content}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-atflow-teal" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.collaborative.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.collaborative.content}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-atflow-mint/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-atflow-mint" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.accessible.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.accessible.content}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.excellence.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.excellence.content}
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="text-xl">
                  {t.values.innovation.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.values.innovation.content}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Flow State Philosophy */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                {t.flowPhilosophy.title}
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>{t.flowPhilosophy.content1}</p>
                <p>{t.flowPhilosophy.content2}</p>
                <p>{t.flowPhilosophy.content3}</p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Activity className="w-16 h-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Flow State
                  </h3>
                  <p className="text-muted-foreground">
                    {language === "ko"
                      ? "완전한 몰입, 불안 감소, 자연스러운 치유"
                      : "Complete immersion, reduced anxiety, natural healing"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-foreground">
            {t.teamCulture.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            {t.teamCulture.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 mr-2 text-primary" />
                  {t.teamCulture.collaborative.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.teamCulture.collaborative.content}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 mr-2 text-accent" />
                  {t.teamCulture.learningFocused.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.teamCulture.learningFocused.content}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-atflow-mint" />
                  {t.teamCulture.purposeDriven.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  {t.teamCulture.purposeDriven.content}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-foreground text-background">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">{t.cta.title}</h2>
          <p className="text-xl text-background/80 mb-8 max-w-3xl mx-auto">
            {t.cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90"
            >
              {t.cta.contactUs}
            </Button>
            <Link to="/">
              <Button
                size="lg"
                variant="outline"
                className="border-background/30 text-background hover:bg-background/10"
              >
                {t.cta.viewProducts}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
