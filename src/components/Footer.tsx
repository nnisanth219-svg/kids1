import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

export default function Footer() {
  return (
    <footer className="border-t border-linen-dark bg-cream">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <AppLogo text="Atelier" iconName="SparklesIcon" size={24} />
            <span className="text-blackberry/40 text-sm">·</span>
            <span className="text-blackberry/50 text-sm font-display italic">Where kids make real things.</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-blackberry/50">
            {[
              { label: 'Sessions', href: '#sessions' },
              { label: 'Gallery', href: '#gallery' },
              { label: 'Gift', href: '#gift' },
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-blackberry transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { name: 'instagram', icon: 'HeartIcon' },
              { name: 'facebook', icon: 'UserGroupIcon' },
            ].map((s) => (
              <a
                key={s.name}
                href="#"
                className="w-9 h-9 rounded-full border border-linen-dark flex items-center justify-center text-blackberry/40 hover:text-fern hover:border-fern transition-all duration-200"
                aria-label={s.name}
              >
                <Icon name={s.icon as any} size={16} variant="outline" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-linen-dark text-center text-xs text-blackberry/35">
          © 2026 Atelier Art Camp · Made with chalk dust and good intentions.
        </div>
      </div>
    </footer>
  );
}