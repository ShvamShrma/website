import { motion } from "framer-motion";
import { Globe, BookOpen, Headphones, MessageCircle, ArrowRight, Star, Users, Award, Building2, CheckCircle, Calendar, GraduationCap, FileText, Layers, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroIllustration from "@/assets/hero-illustration.png";
import featuresIllustration from "@/assets/features-illustration.png";
import founderImage from "@/assets/founder.png";

const Navbar = () => (
  <motion.nav
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5 }}
    className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50"
  >
    <div className="relative max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Globe className="h-6 w-6 text-[#F59E0B]" />
        <span className="font-serif text-[1.65rem] leading-none font-semibold tracking-[-0.015em] text-foreground">
          <span className="lowercase">namast</span>
          <span className="text-emerald-500">E</span>
          <span>urope</span>
        </span>
      </div>

      {/* Center: nav links + appointment */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#languages" className="hover:text-foreground transition-colors duration-200">Languages</a>
          <a href="#features" className="hover:text-foreground transition-colors duration-200">How it Works</a>
          <a href="#testimonials" className="hover:text-foreground transition-colors duration-200">Stories</a>
          <a href="#pricing" className="hover:text-foreground transition-colors duration-200">Pricing</a>
          <Button
            size="sm"
            className="rounded-full px-6 font-semibold bg-[#FFF2E2] text-[#F59E0B] hover:bg-[#FFE3C4] shadow-none"
          >
            Book an Appointment
          </Button>
      </div>

      {/* Right: extreme-right Sign In */}
      <Button
        variant="ghost"
        size="sm"
        className="hidden md:inline-flex text-muted-foreground hover:text-foreground"
      >
        Sign In
      </Button>
    </div>
  </motion.nav>
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }),
};

const HeroSection = () => (
  <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
    {/* Background gradient */}
    <div className="absolute inset-0 bg-[image:var(--gradient-hero)] opacity-[0.03] pointer-events-none" />
    <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-6rem)]">
      {/* Left — Copy */}
      <div className="relative z-10 max-w-xl">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary mb-6"
        >
          <Star className="h-3.5 w-3.5" /> Trusted by 12,000+ learners
        </motion.div>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} custom={1}
          className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] text-foreground mb-6"
        >
          Speak Europe,{" "}
          <span className="text-gradient-saffron">Feel at Home</span>
        </motion.h1>
        <motion.p initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md"
        >
          Master German, French, Spanish & more with courses crafted for Indian learners.
          Cultural context meets modern pedagogy.
        </motion.p>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button size="lg" className="rounded-full px-8 font-semibold text-base shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
            Start Learning — It's Free <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 font-semibold text-base hover:bg-accent/5 transition-colors duration-200">
            Watch Demo
          </Button>
        </motion.div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}
          className="flex items-center gap-6 mt-10 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2"><Users className="h-4 w-4 text-primary" /> 12K+ Students</div>
          <div className="flex items-center gap-2"><Award className="h-4 w-4 text-primary" /> A1–C2 Levels</div>
          <div className="flex items-center gap-2"><Globe className="h-4 w-4 text-primary" /> 8 Languages</div>
        </motion.div>
      </div>

      {/* Right — Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="relative flex justify-center lg:justify-end"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-primary/10 rounded-[2.5rem] blur-2xl scale-90" />
          <img
            src={heroIllustration}
            alt="Globe connecting Indian and European cultures through language learning"
            width={1024}
            height={1024}
            className="relative w-full max-w-lg lg:max-w-xl animate-float"
          />
        </div>
      </motion.div>
    </div>
  </section>
);

const languages = [
  { name: "German", flag: "🇩🇪", learners: "4.2K", color: "bg-secondary" },
  { name: "French", flag: "🇫🇷", learners: "3.8K", color: "bg-accent" },
  { name: "Spanish", flag: "🇪🇸", learners: "2.9K", color: "bg-primary" },
  { name: "Italian", flag: "🇮🇹", learners: "1.6K", color: "bg-secondary" },
  { name: "Portuguese", flag: "🇵🇹", learners: "980", color: "bg-accent" },
  { name: "Dutch", flag: "🇳🇱", learners: "720", color: "bg-primary" },
];

const LanguagesSection = () => (
  <section id="languages" className="py-24 relative">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp} custom={0} className="max-w-2xl mb-16"
      >
        <p className="text-sm font-semibold text-primary tracking-wider uppercase mb-3">Languages</p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
          Your Gateway to Europe
        </h2>
        <p className="text-lg text-muted-foreground">
          Choose from 8 European languages, each taught with cultural nuances that Indian learners connect with.
        </p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {languages.map((lang, i) => (
          <motion.div key={lang.name} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-50px" }} variants={fadeUp} custom={i}
            className="group relative rounded-2xl border border-border bg-card p-6 hover:shadow-elevated hover:border-primary/20 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{lang.flag}</span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{lang.name}</h3>
                  <p className="text-sm text-muted-foreground">{lang.learners} learners</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const features = [
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    description: "A1 to C2 pathways designed by certified European language educators, mapped to CEFR standards.",
  },
  {
    icon: Headphones,
    title: "Immersive Audio",
    description: "Native speaker recordings with accent training, so you sound natural from day one.",
  },
  {
    icon: MessageCircle,
    title: "Live Conversations",
    description: "Practice with native speakers in guided conversation sessions, building real-world confidence.",
  },
];

const FeaturesSection = () => (
  <section id="features" className="py-24 bg-muted/50 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <img src={featuresIllustration} alt="Language learning features: reading, listening, and conversation"
            width={1024} height={1024} loading="lazy" className="w-full max-w-md mx-auto lg:mx-0"
          />
        </motion.div>
        <div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp} custom={0}
          >
            <p className="text-sm font-semibold text-primary tracking-wider uppercase mb-3">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-12">
              Learn the Way{" "}
              <span className="text-gradient-saffron">You Think</span>
            </h2>
          </motion.div>
          <div className="space-y-8">
            {features.map((feature, i) => (
              <motion.div key={feature.title} initial="hidden" whileInView="visible"
                viewport={{ once: true, margin: "-50px" }} variants={fadeUp} custom={i + 1}
                className="flex gap-5"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const testimonials = [
  { name: "Priya Sharma", role: "German B2 Student", text: "NamasteEurope made learning German feel natural. The cultural context helped me understand nuances no textbook ever could.", avatar: "PS" },
  { name: "Arjun Mehta", role: "French A2 Student", text: "The live conversation sessions are incredible. I went from zero to ordering croissants in Paris within 4 months!", avatar: "AM" },
  { name: "Sneha Reddy", role: "Spanish B1 Student", text: "As someone who struggled with language apps, this platform's structured approach finally clicked. Worth every rupee.", avatar: "SR" },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="py-24">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp} custom={0} className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-sm font-semibold text-primary tracking-wider uppercase mb-3">Stories</p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
          Loved by Learners Across India
        </h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div key={t.name} initial="hidden" whileInView="visible"
            viewport={{ once: true, margin: "-50px" }} variants={fadeUp} custom={i}
            className="rounded-2xl border border-border bg-card p-8 hover:shadow-card transition-shadow duration-300"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center">
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm">"{t.text}"</p>
            <div className="flex gap-0.5 mt-4">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const MeetTheFounderSection = () => (
  <section id="founder" className="py-24 bg-gradient-to-b from-background to-secondary/20 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Image + Badges */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="relative lg:mx-0 mx-auto max-w-sm"
        >
          {/* Subtle Glow */}
          <div className="absolute inset-x-0 -top-10 -bottom-10 bg-primary/10 blur-[80px] rounded-full z-0" />
          
          <img src={founderImage} alt="Vikrant Mangal" className="relative z-10 w-full h-[400px] sm:h-[450px] object-cover rounded-[2rem] shadow-2xl border-4 border-white" />
          
          {/* Badges */}
          <div className="relative mt-6 z-20 flex flex-col gap-3">
             <div className="flex flex-wrap gap-3 sm:gap-4">
               <div className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-border/50 flex items-center gap-2 transition-transform hover:scale-105 duration-300 w-fit">
                 <Building2 className="w-4 h-4 text-[#FDBA74]" />
                 <span className="text-sm font-semibold text-gray-800">Mercedes-Benz AG</span>
               </div>
               <div className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-border/50 flex items-center gap-2 transition-transform hover:scale-105 duration-300 w-fit">
                 <CheckCircle className="w-4 h-4 text-[#FDBA74]" />
                 <span className="text-sm font-semibold text-gray-800">German Citizen</span>
               </div>
             </div>
             <div className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-border/50 w-max flex items-center gap-2 transition-transform hover:scale-105 duration-300">
               <Calendar className="w-4 h-4 text-[#FDBA74]" />
               <span className="text-sm font-semibold text-gray-800">10+ Years in Germany</span>
             </div>
          </div>
        </motion.div>

        {/* Right Side: Text */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} custom={0}>
          <p className="text-sm font-bold text-[#FDBA74] tracking-widest uppercase mb-4">Meet the Founder</p>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
            I Was in Your Shoes.<br/>
            <span className="text-[#FDBA74]">Now I'll Show You the Way.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            I'm <strong className="text-foreground">Vikrant Mangal</strong>, founder of NamasteEurope. I came from India with the same doubts you have—and after a decade in Germany, German citizenship, and a career at <strong className="text-foreground">Mercedes-Benz AG</strong>, I can tell you: it's absolutely possible.
          </p>
          
          <blockquote className="border-l-4 border-[#FDBA74] pl-5 italic font-medium text-foreground text-lg mb-6">
            "To thrive in Germany, fluency isn't enough. You need cultural mastery. That's what I deliver."
          </blockquote>
          
          <p className="text-muted-foreground leading-relaxed mb-10">
            My courses go beyond grammar—I give you the insider knowledge of German work culture, communication, and mindset. Plus end-to-end visa guidance, because I've navigated that journey too.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6EE] flex items-center justify-center shrink-0">
                <Lightbulb className="h-5 w-5 text-[#FDBA74]" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Cultural Mastery</h4>
                <p className="text-muted-foreground text-xs leading-relaxed mt-1">Not just words—how Germans think & communicate</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6EE] flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-[#FDBA74]" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Visa Support</h4>
                <p className="text-muted-foreground text-xs leading-relaxed mt-1">Guided from someone who's lived it firsthand</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6EE] flex items-center justify-center shrink-0">
                <GraduationCap className="h-5 w-5 text-[#FDBA74]" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Free Demo Class</h4>
                <p className="text-muted-foreground text-xs leading-relaxed mt-1">Experience the teaching style before you commit</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFF6EE] flex items-center justify-center shrink-0">
                <Layers className="h-5 w-5 text-[#FDBA74]" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Flexible Programs</h4>
                <p className="text-muted-foreground text-xs leading-relaxed mt-1">Intensive, super-intensive & professional tracks</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp} custom={0}
        className="relative rounded-3xl overflow-hidden bg-secondary p-12 md:p-20 text-center"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary/5 rounded-full blur-2xl" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-secondary-foreground mb-6">
            Your European Journey{" "}
            <span className="text-primary">Starts Here</span>
          </h2>
          <p className="text-lg text-secondary-foreground/70 mb-10 max-w-lg mx-auto">
            Join thousands of Indian learners who are unlocking opportunities across Europe. Start for free, no credit card needed.
          </p>
          <Button size="lg" className="rounded-full px-10 font-semibold text-base shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
            Begin Your Free Trial <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-primary" />
            <span className="font-serif font-semibold text-foreground">NamasteEurope</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Bridging cultures through language. Learn European languages with an Indian heart.
          </p>
        </div>
        {[
          { title: "Languages", links: ["German", "French", "Spanish", "Italian", "Portuguese"] },
          { title: "Company", links: ["About Us", "Careers", "Blog", "Contact"] },
          { title: "Support", links: ["Help Center", "Community", "Terms", "Privacy"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-foreground text-sm mb-4 font-sans">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} NamasteEurope. All rights reserved.
      </div>
    </div>
  </footer>
);

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <LanguagesSection />
    <FeaturesSection />
    <TestimonialsSection />
    <MeetTheFounderSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
