import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Future of Education" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />
      </div>

      {/* Header */}
      <header className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-serif font-bold text-xl shadow-lg">
            A
          </div>
          <span className="font-serif font-bold text-2xl tracking-tight text-primary">AI Counsellor</span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth">
            <Button variant="ghost" className="font-medium text-muted-foreground hover:text-primary">
              Log In
            </Button>
          </Link>
          <Link href="/auth">
            <Button className="shadow-lg hover:shadow-xl transition-all">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Content */}
      <main className="relative z-10 flex-1 container mx-auto px-6 flex flex-col justify-center items-center text-center mt-10 md:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20 mb-4 backdrop-blur-sm">
            The Future of Study Abroad Guidance
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold leading-[1.1] text-foreground tracking-tight">
            Your journey to the <br/>
            <span className="ai-gradient-text">World's Best Universities</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Data-driven guidance, personalized university matching, and a step-by-step roadmap powered by advanced AI. Stop guessing, start planning.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-primary/20 shadow-xl hover:shadow-2xl transition-all">
                Start Your Free Assessment
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 bg-background/50 backdrop-blur-sm">
              Explore Features
            </Button>
          </div>
        </motion.div>

        {/* Floating Cards / Features Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
        >
          {[
            { title: "Profile Analysis", desc: "Instant evaluation of your academic standing and acceptance probability." },
            { title: "Smart Shortlisting", desc: "AI-curated list of Dream, Target, and Safe universities tailored to you." },
            { title: "Application Roadmap", desc: "Step-by-step document guidance locked to your specific university choices." }
          ].map((feature, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-xl text-left hover:border-primary/30 transition-colors">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary font-bold">
                {idx + 1}
              </div>
              <h3 className="font-serif font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </main>
      
      <div className="h-20" /> {/* Spacer */}
    </div>
  );
}
