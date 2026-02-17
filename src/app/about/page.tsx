"use client";

import React from "react";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,10vw,12rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          О нас
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
          <p className="text-2xl font-light leading-relaxed uppercase">
            Insite Hub — это союз глубокой юридической экспертизы и передовых технологий искусственного интеллекта.
          </p>
          <p className="text-sm font-medium text-zinc-500 leading-relaxed max-w-md">
            Мы верим, что будущее юриспруденции лежит в автоматизации рутины и концентрации на стратегических решениях. Наша миссия — сделать сложное право простым и доступным для технологического бизнеса.
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b border-black">
        <div className="p-12 border-r border-black flex flex-col justify-between h-[400px]">
          <Shield className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-black uppercase mb-4">Надежность</h3>
            <p className="text-sm text-zinc-600 font-light">Безупречная защита активов и юридическая безопасность в любой юрисдикции.</p>
          </div>
        </div>
        <div className="p-12 border-r border-black flex flex-col justify-between h-[400px] bg-black text-white">
          <Zap className="w-12 h-12 text-zinc-400" />
          <div>
            <h3 className="text-xl font-black uppercase mb-4">Технологичность</h3>
            <p className="text-sm text-zinc-400 font-light">Внедрение ИИ-решений для оптимизации внутренних правовых процессов компании.</p>
          </div>
        </div>
        <div className="p-12 flex flex-col justify-between h-[400px]">
          <Globe className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-black uppercase mb-4">Масштаб</h3>
            <p className="text-sm text-zinc-600 font-light">Сопровождение сделок и проектов по всему миру, включая крипто-активы и DeFi.</p>
          </div>
        </div>
      </section>

      {/* Team Preview Placeholder */}
      <section className="py-32 px-6 md:px-20 border-b border-black">
        <h2 className="text-5xl font-black uppercase mb-20 tracking-tighter">Команда экспертов</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group">
              <div className="aspect-[3/4] bg-zinc-100 mb-6 grayscale hover:grayscale-0 transition-all duration-700 border border-black/5" />
              <h4 className="text-sm font-black uppercase mb-1">Партнер {i}</h4>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">LegalTech / Corporate Law</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
