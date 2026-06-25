import { Github, Linkedin, Mail, Zap, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-display font-semibold text-sm text-white">
            Noel<span className="text-gradient">.dev</span>
          </span>
        </div>

        <p className="text-gray-600 text-xs text-center">
          © 2026 Noel Ann Roy · Built with React, Vite & Framer Motion
        </p>

        <div className="flex items-center gap-4">
          {[
            { href: 'https://github.com/Noel-Ann-Roy', icon: Github },
            { href: 'https://www.linkedin.com/in/noel-ann-roy-9734b231b/', icon: Linkedin },
            { href: 'mailto:noelannroy2006@gmail.com', icon: Mail },
          ].map(({ href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-white transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="w-8 h-8 rounded-lg glass border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 transition-all ml-2"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
