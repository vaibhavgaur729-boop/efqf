import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-neon flex items-center justify-center font-display font-bold text-white text-xl">
                F
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-tight">Funngro</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              The ultimate launchpad for Gen Z. Earn money, build your portfolio, and work on real projects with real companies. Your passion, your paycheck.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-4">Platform</h4>
            <ul className="flex flex-col gap-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</Link></li>
              <li><Link href="/skills" className="text-muted-foreground hover:text-primary transition-colors">How it Works</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-white mb-4">Legal</h4>
            <ul className="flex flex-col gap-3">
              <li><span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Terms of Service</span></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Funngro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm font-display font-bold text-white">Built for Teenlancers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
