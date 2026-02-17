"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function BlogPage() {
  // Simulating loading state for WordPress/Telegram posts
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const tgPosts = [
    {
      date: "15.02.2026",
      text: "Как ИИ меняет ландшафт интеллектуальной собственности в 2026 году. Основные тренды и риски.",
      link: "https://t.me/pravo_ai_crypto"
    },
    {
      date: "12.02.2026",
      text: "Разбор нового законопроекта о цифровых активах. Что изменится для инвесторов?",
      link: "https://t.me/pravo_ai_crypto"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,10vw,12rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          Блог
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <p className="text-2xl font-light text-zinc-500 uppercase max-w-xl">
            Мнения экспертов, новости права и ИИ, а также апдейты из нашего Telegram канала.
          </p>
          <a 
            href="https://t.me/pravo_ai_crypto" 
            target="_blank"
            className="flex items-center space-x-4 bg-[#229ED9] text-white px-8 py-4 text-xs font-black uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Подписаться на Telegram</span>
          </a>
        </div>
      </section>

      {/* WordPress & Telegram Section - Redesigned for Elite Look */}
      <section className="grid grid-cols-1 md:grid-cols-12 border-b border-black">
        {/* WordPress Posts */}
        <div className="md:col-span-8 border-r border-black">
          <div className="p-12 md:p-20">
            <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-20">Editorial / Articles</h2>
            {loading ? (
              <div className="space-y-20 animate-pulse">
                {[1, 2].map(i => (
                  <div key={i} className="space-y-8">
                    <div className="aspect-[21/9] bg-zinc-50 border border-black/5" />
                    <div className="h-10 bg-zinc-50 w-3/4" />
                    <div className="h-4 bg-zinc-50 w-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-32">
                {[1, 2].map(i => (
                  <article key={i} className="group cursor-pointer">
                    <div className="aspect-[21/9] overflow-hidden mb-12 border border-black/5">
                      <img 
                        src={i === 1 
                          ? "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
                          : "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop"} 
                        alt="Article Cover" 
                        className="w-full h-full object-cover bw-to-color transition-all duration-1000 scale-105 group-hover:scale-100"
                      />
                    </div>
                    <div className="flex justify-between items-baseline mb-6">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">10 Feb 2026 • Insights</span>
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 border border-zinc-200">LegalTech</span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-black uppercase mb-8 leading-[0.9] tracking-tighter group-hover:text-zinc-500 transition-colors">
                      {i === 1 ? "Цифровая трансформация юридического консалтинга" : "Будущее M&A в эпоху генеративного ИИ"}
                    </h3>
                    <p className="text-lg font-light text-zinc-600 leading-relaxed mb-10 max-w-3xl uppercase tracking-tight">
                      Разбор ключевых изменений в методологии работы крупных консалтинговых групп при внедрении собственных LLM-решений.
                    </p>
                    <div className="inline-flex items-center space-x-6 text-xs font-black uppercase tracking-[0.2em] border-b border-black pb-2 group-hover:pr-6 transition-all">
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Telegram Sidebar - Elite Style */}
        <div className="md:col-span-4 bg-zinc-50/80 p-12 md:p-16">
          <div className="sticky top-32">
            <div className="flex items-center justify-between mb-20">
              <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Telegram Feed</h2>
              <div className="w-2 h-2 bg-[#229ED9] rounded-full animate-ping" />
            </div>
            
            <div className="space-y-1">
              {tgPosts.map((post, idx) => (
                <a 
                  key={idx} 
                  href={post.link} 
                  target="_blank"
                  className="block p-10 bg-white border border-black mb-4 hover:bg-black hover:text-white transition-all duration-500 group"
                >
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-[10px] font-bold text-zinc-400 group-hover:text-zinc-500 transition-colors">{post.date}</span>
                    <MessageCircle className="w-4 h-4 text-[#229ED9]" />
                  </div>
                  <p className="text-lg font-bold uppercase leading-tight mb-10 tracking-tight">
                    {post.text}
                  </p>
                  <div className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                    <span>View in Telegram</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-20 p-8 border border-dashed border-zinc-300 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6">Join our community</p>
              <p className="text-sm font-light uppercase mb-8">Эксклюзивные инсайты и разборы кейсов ежедневно</p>
              <a 
                href="https://t.me/pravo_ai_crypto" 
                target="_blank"
                className="inline-block w-full py-4 bg-black text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-zinc-800 transition-colors"
              >
                Subscribe @pravo_ai_crypto
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
