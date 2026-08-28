"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageSelector } from '../ui/LanguageSelector';

export function Navigation() {
  const t = useTranslations('Navigation');
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/projects', label: t('projects') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 md:p-8 flex items-center justify-between pointer-events-none">
      <div className="pointer-events-auto">
        <Link href="/" aria-label={t('home')} className="text-2xl sm:text-3xl font-bold font-caveat hover:opacity-75 transition-opacity">
          Yann Edikeu
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-10 text-xl font-dongle">
        {navLinks.map(link => (
          <Link key={link.href} href={link.href} className="hover:opacity-75 transition-opacity">{link.label}</Link>
        ))}
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        className="pointer-events-auto md:hidden p-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? t("menuClose") : t("menuOpen")}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="pointer-events-auto absolute top-full left-0 right-0 bg-background/95 backdrop-blur-sm p-8 md:hidden flex flex-col items-center gap-6 text-2xl font-dongle h-[calc(100vh-80px)]">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="hover:opacity-75 transition-opacity">
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <div className="pointer-events-auto flex items-center gap-4">
        <ThemeToggle />
        <LanguageSelector />
      </div>
    </header>
  );
}
