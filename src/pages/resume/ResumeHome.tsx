import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, Sparkles, Shield, Zap, Layout } from 'lucide-react';
import { ResumeNav } from '@/components/resume/ResumeNav';

export default function ResumeHome() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background mesh-gradient relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <ResumeNav />
      
      <main className="flex-1 flex flex-col items-center pt-16 pb-24 px-6 relative z-10 w-full max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Sparkles className="w-3 h-3" />
          <span>AI-POWERED RESUME BUILDER</span>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-4xl mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Build a Resume <br />
            <span className="text-gradient">That Gets You Hired.</span>
          </h1>
          <p className="text-muted-foreground text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Revolutionize your job search with our AI-driven builder. Smart suggestions, ATS optimization, and professional templates.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/builder')}
              className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-lg hover:opacity-90 transition-all shadow-2xl shadow-primary/30 hover:shadow-primary/40 active:scale-95"
            >
              Start Building For Free
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('/preview')}
              className="inline-flex items-center gap-2 px-8 py-5 rounded-2xl bg-secondary text-secondary-foreground font-bold text-lg hover:bg-muted transition-all active:scale-95"
            >
              View Templates
            </button>
          </div>
        </div>

        {/* Features Preview / Card */}
        <div className="w-full max-w-5xl rounded-3xl p-1 bg-gradient-to-br from-primary/20 via-border/50 to-accent/20 shadow-3xl mb-32 animate-in fade-in zoom-in-95 duration-1000 delay-500 fill-mode-both">
          <div className="rounded-[calc(1.5rem-1px)] bg-card border border-border p-8 md:p-12 overflow-hidden relative group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors" />
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Smart AI Suggestions</h2>
                <div className="space-y-4">
                  {[
                    "AI-powered bullet point generation",
                    "Real-time ATS score optimization",
                    "Keyword suggestions for your industry",
                    "Professional summary generator"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-muted-foreground font-medium">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl bg-muted/50 border-2 border-dashed border-border flex items-center justify-center group-hover:border-primary/50 transition-colors overflow-hidden">
                   <div className="p-6 w-full h-full flex flex-col gap-4 scale-90 group-hover:scale-95 transition-transform">
                      <div className="h-4 w-2/3 bg-muted rounded animate-pulse" />
                      <div className="h-4 w-full bg-muted rounded animate-pulse" />
                      <div className="h-24 w-full bg-primary/10 rounded-xl" />
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-8 w-full bg-muted rounded" />
                        <div className="h-8 w-full bg-muted rounded" />
                      </div>
                   </div>
                </div>
                <div className="absolute -bottom-6 -right-6 glass p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-primary/10">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">ATS Score</div>
                    <div className="text-xl font-bold text-foreground">98/100</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-32">
          {[
            { icon: Layout, title: "Modern Templates", desc: "Select from a variety of pixel-perfect designs tailored for top companies." },
            { icon: Zap, title: "Lightning Fast", desc: "Craft and export your resume in under 5 minutes with our streamlined flow." },
            { icon: Sparkles, title: "AI Generation", desc: "Don't stare at a blank page. Let AI write your first draft for you." }
          ].map((feat, i) => (
            <div key={i} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <feat.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border/50 py-12 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="w-6 h-6 text-primary" />
            <span>AI Resume Builder</span>
          </div>
          
          <div className="text-muted-foreground text-sm font-medium">
            Developed with ❤️ by <span className="text-foreground font-bold hover:text-primary transition-colors cursor-default">Mounesh Pattar</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">Privacy</a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">Terms</a>
            <a href="#" className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
