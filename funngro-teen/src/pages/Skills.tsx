import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Code, PenTool, Video, Image as ImageIcon, Music, GraduationCap, MonitorPlay, Mic, Languages, Database, Heart, MousePointer2 } from "lucide-react";

import writingImg from "@assets/skill-writing.png";
import designImg from "@assets/skill-design.png";
import videoImg from "@assets/skill-video.png";
import socialImg from "@assets/skill-social.png";
import codingImg from "@assets/skill-coding.png";
import photoImg from "@assets/skill-photo.png";
import musicImg from "@assets/skill-music.png";
import tutoringImg from "@assets/skill-tutoring.png";
import animationImg from "@assets/skill-animation.png";
import voiceoverImg from "@assets/skill-voiceover.png";
import translationImg from "@assets/skill-translation.png";
import dataentryImg from "@assets/skill-dataentry.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const skills = [
  { title: "Content Writing", icon: <PenTool className="w-6 h-6 text-primary" />, image: writingImg, desc: "Write blogs, articles, and copy." },
  { title: "Graphic Design", icon: <PenTool className="w-6 h-6 text-accent" />, image: designImg, desc: "Create logos, posters, and UI." },
  { title: "Video Editing", icon: <Video className="w-6 h-6 text-secondary" />, image: videoImg, desc: "Edit reels, shorts, and vlogs." },
  { title: "Social Media", icon: <Heart className="w-6 h-6 text-primary" />, image: socialImg, desc: "Manage accounts and grow followers." },
  { title: "Coding", icon: <Code className="w-6 h-6 text-accent" />, image: codingImg, desc: "Build websites and simple apps." },
  { title: "Photography", icon: <ImageIcon className="w-6 h-6 text-secondary" />, image: photoImg, desc: "Shoot and edit professional photos." },
  { title: "Music Production", icon: <Music className="w-6 h-6 text-primary" />, image: musicImg, desc: "Create beats, mix, and master audio." },
  { title: "Tutoring", icon: <GraduationCap className="w-6 h-6 text-accent" />, image: tutoringImg, desc: "Teach subjects you excel at." },
  { title: "Animation", icon: <MonitorPlay className="w-6 h-6 text-secondary" />, image: animationImg, desc: "Create 2D/3D animations." },
  { title: "Voiceover", icon: <Mic className="w-6 h-6 text-primary" />, image: voiceoverImg, desc: "Record professional voiceovers." },
  { title: "Translation", icon: <Languages className="w-6 h-6 text-accent" />, image: translationImg, desc: "Translate documents and content." },
  { title: "Data Entry", icon: <Database className="w-6 h-6 text-secondary" />, image: dataentryImg, desc: "Manage spreadsheets and data." }
];

const steps = [
  { num: "01", title: "Register", desc: "Sign up on Funngro using your email or phone number. It takes less than 2 minutes." },
  { num: "02", title: "Build Profile", desc: "Showcase your talents. Even if you don't have experience, highlight what you love doing." },
  { num: "03", title: "Choose Skills", desc: "Select from our 12+ skill categories where you feel most confident." },
  { num: "04", title: "Get Tasks", desc: "Apply for projects from real companies that match your skill set." },
  { num: "05", title: "Earn Money", desc: "Submit your work, get approved, and receive payment directly in your account." }
];

export default function Skills() {
  useEffect(() => {
    document.title = "Teen Skills & Earning Opportunities | Funngro Teenlancer";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore 12+ skills you can monetize as a teen. From coding to content writing, find your niche on Funngro.");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Background elements */}
      <div className="fixed top-[10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Header */}
      <header className="pt-32 pb-20 px-4 md:px-6 container mx-auto text-center max-w-4xl">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-6">
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-display font-bold text-white">
            Your skills.<br/>Your <span className="text-gradient">superpower.</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-xl text-muted-foreground">
            Whether you're a self-taught coder, a TikTok editing wizard, or a creative writer — there's a company looking for your talent right now.
          </motion.p>
        </motion.div>
      </header>

      {/* Skills Grid */}
      <section className="py-20 container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skills.map((skill, i) => (
            <motion.div 
              key={i}
              variants={fadeInUp}
              className="glass-panel group rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all hover:-translate-y-2 cursor-pointer"
            >
              <div className="h-48 w-full bg-muted/50 relative overflow-hidden">
                {skill.image ? (
                  <img src={skill.image} alt={skill.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/5 to-white/10 group-hover:scale-110 transition-transform duration-700">
                    <MousePointer2 className="w-12 h-12 text-white/20" />
                  </div>
                )}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/10">
                  {skill.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-white mb-2">{skill.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{skill.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it Works Steps */}
      <section className="py-32 bg-white/5 border-y border-white/10 backdrop-blur-sm relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">How to become a Teenlancer</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">From signing up to getting paid, the process is designed to be simple and secure for teenagers.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-5 gap-4">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div className="glass-panel p-6 rounded-3xl h-full border border-white/10 hover:bg-white/10 transition-colors z-10 relative">
                    <div className="text-4xl font-display font-bold text-white/20 mb-4">{step.num}</div>
                    <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-white/20 z-0" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Got questions?</h2>
          <p className="text-xl text-muted-foreground">Everything you need to know about working on Funngro.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {[
            { q: "Is Funngro really safe for teenagers?", a: "Yes. Safety is our #1 priority. Every company and project is strictly verified before it appears on the platform. We ensure a secure environment for all Teenlancers." },
            { q: "How do I get paid?", a: "Payments are processed securely through bank transfers or UPI directly into your or your parents' verified account once a project is completed and approved." },
            { q: "Do I need prior experience?", a: "No! Many projects are perfect for beginners. You can start small, learn on the job, and build your portfolio as you go." },
            { q: "Is there any fee to join?", a: "No, joining Funngro as a Teenlancer is 100% free. We don't charge teens to access opportunities." }
          ].map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="glass-panel border border-white/10 rounded-2xl px-6 bg-transparent data-[state=open]:bg-white/5 transition-colors">
              <AccordionTrigger className="text-lg font-bold text-white hover:no-underline py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
        <Button size="lg" className="bg-gradient-neon hover:opacity-90 transition-opacity text-white font-bold rounded-full px-12 h-16 text-xl border-0 group shadow-[0_0_40px_rgba(282,84%,59%,0.4)]">
          Start Earning Now
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </section>
    </div>
  );
}
