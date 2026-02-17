"use client";

import React, { useState } from "react";
import Link from "next/link";
import { services, categories } from "@/lib/data/services";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X } from "lucide-react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter">
          INSITE<span className="text-muted-foreground font-light">HUB</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-12">
          <Link href="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors uppercase tracking-widest">
            О нас
          </Link>
          
          <div className="group relative">
            <button className="flex items-center space-x-1 text-sm font-medium hover:text-muted-foreground transition-colors uppercase tracking-widest">
              <span>Услуги</span>
              <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
            </button>
            
            {/* Mega Menu */}
            <div className="absolute top-full -left-48 w-[800px] bg-white border border-black p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
              <div className="grid grid-cols-3 gap-8">
                {categories.map((category) => (
                  <div key={category}>
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4 border-b pb-2">
                      {category}
                    </h4>
                    <ul className="space-y-2">
                      {services
                        .filter((s) => s.category === category)
                        .map((service) => (
                          <li key={service.id}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="text-xs hover:pl-2 transition-all duration-300 block py-1"
                            >
                              {service.title}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link href="/cases" className="text-sm font-medium hover:text-muted-foreground transition-colors uppercase tracking-widest">
            Кейсы
          </Link>
          <Link href="/blog" className="text-sm font-medium hover:text-muted-foreground transition-colors uppercase tracking-widest">
            Блог
          </Link>
        </nav>

        <Link
          href="/contact"
          className="hidden md:block px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black border border-black transition-all duration-300"
        >
          Связаться
        </Link>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu (simplified) */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-black p-6 space-y-4">
          <Link href="/about" className="block text-lg font-bold">О нас</Link>
          <Link href="/services" className="block text-lg font-bold">Услуги</Link>
          <Link href="/cases" className="block text-lg font-bold">Кейсы</Link>
          <Link href="/blog" className="block text-lg font-bold">Блог</Link>
          <Link href="/contact" className="block text-lg font-bold">Контакты</Link>
        </div>
      )}
    </header>
  );
};
