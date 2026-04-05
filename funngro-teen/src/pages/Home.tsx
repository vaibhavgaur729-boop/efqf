import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, TrendingUp, CheckCircle2 } from "lucide-react";

import heroImg from "@assets/hero-teens.png";
import earnImg from "@assets/earn-money.png";
import sharkTankImg from "@assets/ezgif-2-5feeca849e-one_one_1775362602983.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  useEffect(() => {
    document.title = "Become a Teenlancer | Funngro – Earn Money as a Teen";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Funngro is a platform that empowers teenagers to become Teenlancers. Earn real money working on skills you love.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background elements */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 md:px-6 container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-white/90">The First Platform Built for Teens</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight text-white">
              Turn your passion into your <span className="text-gradient">paycheck.</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-lg">
              Don't wait to grow up to start earning. Become a Teenlancer, work with real companies, and build your future today.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-gradient-neon hover:opacity-90 transition-opacity text-white font-bold rounded-full px-8 h-14 text-lg border-0 group">
                Become a Teenlancer
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm">
                Explore Skills
              </Button>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex items-center gap-4 pt-8 border-t border-white/10 mt-8">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=teen${i}&backgroundColor=240,10,4`} alt="Teenlancer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="text-white font-bold">50,000+ Teenlancers</p>
                <p className="text-muted-foreground">already earning on Funngro</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-neon rounded-[2.5rem] blur-xl opacity-30 animate-pulse" />
            <img 
              src={heroImg} 
              alt="Teens working together on laptops" 
              className="relative z-10 w-full h-auto object-cover rounded-[2.5rem] border border-white/10 shadow-2xl"
            />
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-panel p-4 rounded-2xl z-20 flex items-center gap-3 shadow-xl"
            >
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">First Gig</p>
                <p className="text-xs text-secondary font-medium">₹2,500 Earned!</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Earned", value: "₹10 Cr+" },
              { label: "Active Teenlancers", value: "50k+" },
              { label: "Companies", value: "2000+" },
              { label: "Skills Available", value: "12+" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="text-center"
              >
                <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-muted-foreground uppercase tracking-wider text-sm font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Shark Tank India Season 2 Section */}
      <section className="py-20 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-panel rounded-[2.5rem] border border-white/10 overflow-hidden"
        >
          <div className="grid md:grid-cols-2 gap-0 items-center">
            <div className="p-10 md:p-14 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border w-fit text-sm font-bold" style={{ borderColor: "#3aaa5c", color: "#3aaa5c", background: "rgba(58,170,92,0.08)" }}>
                As Featured On
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                Funngro pitched on<br />
                <span style={{ color: "#3aaa5c" }}>Shark Tank India</span><br />
                Season 2
              </h2>
              <p className="text-white/70 text-lg leading-relaxed">
                Our vision of empowering India's teenagers impressed the Sharks. Funngro was featured on Shark Tank India Season 2 — a milestone that validated our mission to make every teen a Teenlancer.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {["National Recognition", "Investor Backed", "Verified Platform"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative h-72 md:h-full min-h-[320px]">
              <img
                src={sharkTankImg}
                alt="Funngro featured on Shark Tank India Season 2"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent md:bg-gradient-to-l" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Why wait? The world is ready for your ideas.
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-xl text-muted-foreground"
          >
            We built Funngro because we believe teenagers are the smartest, most creative people on the planet.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Work on Your Terms",
              desc: "Choose projects that fit your schedule. No bosses, no fixed hours. You are the CEO of your own time.",
              icon: <Zap className="w-8 h-8 text-primary" />
            },
            {
              title: "Build a Real Resume",
              desc: "Get an edge over everyone else. Build a portfolio of real work for real companies before you even finish high school.",
              icon: <TrendingUp className="w-8 h-8 text-accent" />
            },
            {
              title: "Earn Real Money",
              desc: "Save up for that new phone, buy your own games, or start investing. Your skills have value — get paid for them.",
              icon: <Sparkles className="w-8 h-8 text-secondary" />
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
              }}
              className="glass-panel p-8 rounded-3xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it Works Snapshot */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
                Get started in minutes, not years.
              </motion.h2>
              
              <div className="space-y-6">
                {[
                  "Create your Teenlancer profile",
                  "Select skills you're good at (or want to learn)",
                  "Apply to real projects from top companies",
                  "Complete the work and get paid instantly"
                ].map((step, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-lg text-white/90">{step}</p>
                  </motion.div>
                ))}
              </div>
              
              <motion.div variants={fadeInUp} className="mt-10">
                <Link href="/skills">
                  <Button variant="link" className="text-accent hover:text-accent/80 text-lg p-0 h-auto font-bold group">
                    See all available skills
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src={earnImg} 
                alt="Teen celebrating successful project completion" 
                className="w-full h-auto rounded-3xl object-cover border border-white/10 shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-neon opacity-20" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel max-w-4xl mx-auto rounded-[3rem] p-12 md:p-20 text-center border border-white/20"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Ready to start your journey?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join 50,000+ other teens who are already building their portfolios and earning real money.
            </p>
            <Button size="lg" className="bg-white text-background hover:bg-white/90 font-bold rounded-full px-10 h-16 text-xl border-0">
              Register as a Teenlancer
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
