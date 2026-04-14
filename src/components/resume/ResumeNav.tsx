import { NavLink as RouterNavLink } from 'react-router-dom';
import { FileText, Eye, Award, Sparkles } from 'lucide-react';

const links = [
  { to: '/builder', label: 'Builder', icon: FileText },
  { to: '/preview', label: 'Preview', icon: Eye },
  { to: '/proof', label: 'Proof', icon: Award },
];

export function ResumeNav() {
  return (
    <nav className="sticky top-0 z-50 w-full px-6 py-4 flex items-center justify-center pointer-events-none">
      <div className="glass flex items-center justify-between w-full max-w-5xl px-6 py-2.5 rounded-2xl shadow-xl shadow-primary/5 pointer-events-auto transition-all hover:shadow-primary/10">
        <RouterNavLink 
          to="/" 
          className="flex items-center gap-2 font-bold text-lg tracking-tight text-foreground group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="hidden sm:block">AI Resume</span>
        </RouterNavLink>
        
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map(({ to, label, icon: Icon }) => (
            <RouterNavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden md:inline">{label}</span>
            </RouterNavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
