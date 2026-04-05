import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/10 bg-background/80">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-white text-xl" style={{ background: "linear-gradient(135deg, #3aaa5c 0%, #52c478 100%)" }}>
            F
          </div>
          <span className="font-display font-bold text-xl tracking-tight" style={{ color: "#3aaa5c" }}>Funngro</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/skills" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
            Skills & Work
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full glass-panel border-t border-white/10 py-6 px-4 flex flex-col gap-6"
          >
            <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-white/80 hover:text-white">
              Home
            </Link>
            <Link href="/skills" onClick={() => setIsOpen(false)} className="text-lg font-medium text-white/80 hover:text-white">
              Skills & Work
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
