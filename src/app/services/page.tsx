"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { services, categories } from "@/lib/data/services";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("Все");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory = activeCategory === "Все" || service.category === activeCategory;
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      <section className="pt-32 pb-20 px-6 md:px-20 border-b border-black">
        <h1 className="text-[clamp(3rem,8vw,10rem)] font-black uppercase leading-[0.8] tracking-tighter mb-12">
          Наши<br/>Услуги
        </h1>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <p className="max-w-xl text-xl font-light text-zinc-500 uppercase tracking-tight">
            Экспертиза на стыке права и технологий. Мы предлагаем решения для самых сложных вызовов современного бизнеса.
          </p>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="ПОИСК УСЛУГИ..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-50 border border-black py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest focus:outline-none focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      <section className="px-6 md:px-20 py-12 border-b border-black sticky top-20 bg-white/90 backdrop-blur-md z-40">
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => setActiveCategory("Все")}
            className={cn(
              "px-6 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-300",
              activeCategory === "Все" ? "bg-black text-white border-black" : "bg-white text-black border-zinc-200 hover:border-black"
            )}
          >
            Все (13)
          </button>
          {categories.map((category) => (
            <button 
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2 text-[10px] font-bold uppercase tracking-widest border transition-all duration-300",
                activeCategory === category ? "bg-black text-white border-black" : "bg-white text-black border-zinc-200 hover:border-black"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-black">
        {filteredServices.map((service) => (
          <Link 
            key={service.id} 
            href={`/services/${service.slug}`}
            className="group p-12 border-r border-b border-black hover:bg-black hover:text-white transition-colors duration-500"
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-500 mb-8 block">
                  {service.category}
                </span>
                <h3 className="text-3xl font-bold mb-6 leading-tight uppercase">
                  {service.title}
                </h3>
                <p className="text-base font-light leading-relaxed mb-12 opacity-60 group-hover:opacity-100 transition-opacity">
                  {service.description}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  Подробнее
                </span>
                <ArrowRight className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-all duration-500" />
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
