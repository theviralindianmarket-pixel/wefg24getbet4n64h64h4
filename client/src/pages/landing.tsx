import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, TrendingUp, Globe, Users, Sparkles, Award, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import heroGlobe from "@assets/generated_images/Hero_globe_learning_network_7a03970c.png";
import avatar1 from "@assets/generated_images/Learner_testimonial_avatar_1_41151c16.png";
import avatar2 from "@assets/generated_images/Learner_testimonial_avatar_2_5d16c4fe.png";
import avatar3 from "@assets/generated_images/Learner_testimonial_avatar_3_3047c431.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const features = [
  {
    icon: Target,
    title: "Personalized Learning Pathways",
    description: "Discover courses and skills tailored to your goals and learning pace."
  },
  {
    icon: TrendingUp,
    title: "Visual Progress Tracking",
    description: "See your growth with beautiful charts and milestone timelines."
  },
  {
    icon: Globe,
    title: "Showcase Your Skills Globally",
    description: "Build your learning resume and share it with the world."
  },
  {
    icon: Users,
    title: "Join Learning Communities",
    description: "Connect with motivated learners and share your journey."
  }
];

const testimonials = [
  {
    avatar: avatar1,
    name: "Alex Chen",
    location: "🇺🇸 San Francisco",
    quote: "Upnise transformed how I track my learning. It's like LinkedIn but for what I'm actually learning!"
  },
  {
    avatar: avatar2,
    name: "Sarah Mitchell",
    location: "🇬🇧 London",
    quote: "Finally, a way to showcase my skills that isn't just another resume. The progress visualizations are incredible."
  },
  {
    avatar: avatar3,
    name: "Raj Patel",
    location: "🇮🇳 Mumbai",
    quote: "The community feature keeps me motivated. Seeing others' journeys inspires me to keep learning every day."
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold font-sans">Upnise</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">
                Features
              </a>
              <a href="#learners" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-learners">
                For Learners
              </a>
              <a href="#community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-community">
                Community
              </a>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/dashboard">
                <Button data-testid="button-join-now">
                  Join Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5 dark:from-primary/5 dark:to-accent/5" />
        <div className="absolute inset-0 opacity-30">
          <img src={heroGlobe} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Your Learning Journey,{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Elevated
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed"
            >
              Discover what you've learned, track your growth, and build your learning identity.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 gap-2 group" data-testid="button-start-journey">
                  Start Your Journey
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/community">
                <Button size="lg" variant="outline" className="text-lg px-8" data-testid="button-explore-profiles">
                  Explore Profiles
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-4">
              Everything you need to grow
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground">
              Track, showcase, and celebrate your learning achievements
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-6 h-full hover-elevate transition-all duration-300 hover:shadow-lg" data-testid={`card-feature-${index}`}>
                  <div className="rounded-lg bg-primary/10 dark:bg-primary/20 w-12 h-12 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Loved by learners worldwide</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of motivated individuals tracking their growth
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-6 hover-elevate transition-all duration-300" data-testid={`card-testimonial-${index}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6">
              Start building your learning identity today
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Join a global community of learners who are taking control of their growth journey
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Link href="/dashboard">
                <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-create-profile">
                  Create My Profile
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-bold">Upnise</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Upnise. Your learning journey, elevated.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
