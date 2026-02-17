"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from(".hero-title span", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power4.out",
      });

      gsap.from(".hero-sub", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.5,
      });

      // Section Titles Reveal
      gsap.utils.toArray<HTMLElement>(".section-title").forEach((title) => {
        gsap.from(title, {
          scrollTrigger: {
            trigger: title,
            start: "top 80%",
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });

      // Service Cards Reveal
      gsap.from(".service-card", {
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 70%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[90vh] flex flex-col justify-center px-6 md:px-20 border-b border-black overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Elite Building" 
            className="w-full h-full object-cover bw-to-color opacity-40 transition-opacity duration-1000 group-hover:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
        </div>
        <div className="relative z-20 text-white">
          <h1 className="hero-title text-[clamp(3rem,10vw,12rem)] font-black leading-[0.85] tracking-tighter uppercase mb-12">
            <span className="block overflow-hidden">Legaltech</span>
            <span className="block overflow-hidden">Consulting</span>
            <span className="block overflow-hidden text-zinc-500">Future-Proof</span>
          </h1>
          <div className="hero-sub flex flex-col md:flex-row justify-between items-end gap-8">
            <p className="max-w-xl text-lg md:text-2xl font-light leading-snug uppercase tracking-tight text-zinc-300">
              Insite Hub — консалтинг на стыке права и ИИ. Мы помогаем крупному бизнесу внедрять технологии, защищать активы и структурировать будущее.
            </p>
            <Link 
              href="/services" 
              className="group flex items-center space-x-4 text-sm font-bold uppercase tracking-widest border-b border-white pb-2 hover:pr-4 transition-all text-white"
            >
              <span>Наши услуги</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-32 px-6 md:px-20 border-b border-black">
        <div className="flex justify-between items-baseline mb-20">
          <h2 className="section-title text-4xl md:text-7xl font-black">Услуги</h2>
          <Link href="/services" className="text-sm font-bold uppercase tracking-widest hover:underline">
            Все услуги
          </Link>
        </div>
        
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black">
          {services.slice(0, 6).map((service) => (
            <Link 
              key={service.id} 
              href={`/services/${service.slug}`}
              className="service-card group p-10 border-r border-b border-black hover:bg-black hover:text-white transition-colors duration-500"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-500 mb-8 block">
                {service.category}
              </span>
              <h3 className="text-2xl font-bold mb-6 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-sm font-light leading-relaxed mb-8 opacity-60 group-hover:opacity-100 transition-opacity">
                {service.description}
              </p>
              <div className="flex justify-end">
                <ArrowRight className="w-6 h-6 opacity-0 group-hover:opacity-100 translate-x-[-20px] group-hover:translate-x-0 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy Section (Visual Interlude) */}
      <section className="py-32 px-6 md:px-20 bg-black text-white">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-black mb-12 leading-none uppercase">
            Мы не просто юристы.<br/>Мы архитекторы <span className="text-zinc-600">цифрового права</span>.
          </h2>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-zinc-400">
            В мире, где ИИ меняет правила игры, мы обеспечиваем правовой фундамент для инноваций. Минимализм в подходе, сложность в реализации, элитарность в результате.
          </p>
        </div>
      </section>

      {/* Telegram Feed Preview - Redesigned for Elite Look */}
      <section className="py-32 px-6 md:px-20 border-b border-black overflow-hidden">
        <h2 className="section-title text-4xl md:text-7xl font-black mb-20 uppercase tracking-tighter">
          AI & Law <span className="text-zinc-300">Insights</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border border-black">
          <div className="md:col-span-4 p-12 border-b md:border-b-0 md:border-r border-black flex flex-col justify-between bg-zinc-50">
            <div>
              <div className="flex items-center space-x-2 mb-8">
                <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em]">Live Channel</h4>
              </div>
              <p className="text-xl font-light leading-snug uppercase mb-8">
                Следите за актуальными новостями права и ИИ в нашем канале <span className="font-bold">@pravo_ai_crypto</span>
              </p>
            </div>
            <a 
              href="https://t.me/pravo_ai_crypto" 
              target="_blank" 
              className="group flex items-center justify-between text-xs font-black uppercase tracking-widest border-b border-black pb-4 hover:pr-4 transition-all"
            >
              <span>Подписаться</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="p-12 border-b md:border-b-0 md:border-r border-black hover:bg-black hover:text-white transition-all duration-500 group">
              <span className="text-[10px] font-bold text-zinc-400 mb-8 block group-hover:text-zinc-500">15 ФЕВРАЛЯ, 2026</span>
              <p className="text-2xl font-black uppercase leading-tight mb-12">
                "ИИ в судебной системе: Как новые алгоритмы меняют подход к доказательствам в РФ"
              </p>
              <Link href="/blog" className="text-[10px] font-black uppercase tracking-widest border-b border-zinc-200 group-hover:border-white pb-1">
                Читать в источнике
              </Link>
            </div>
            <div className="p-12 hover:bg-black hover:text-white transition-all duration-500 group">
              <span className="text-[10px] font-bold text-zinc-400 mb-8 block group-hover:text-zinc-500">12 ФЕВРАЛЯ, 2026</span>
              <p className="text-2xl font-black uppercase leading-tight mb-12">
                "Новые требования к криптобиржам: Что нужно знать владельцам цифровых активов"
              </p>
              <Link href="/blog" className="text-[10px] font-black uppercase tracking-widest border-b border-zinc-200 group-hover:border-white pb-1">
                Читать в источнике
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
