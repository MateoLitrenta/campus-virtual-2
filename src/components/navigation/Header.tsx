"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Bell, Search, Settings } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  // Determine current page details based on path
  const getPageDetails = () => {
    switch (pathname) {
      case "/academico":
        return { title: "Contenido Académico", subtitle: "5° grado • Turno mañana" };
      case "/mensajes":
        return { title: "Mensajes", subtitle: "Canales y chats privados" };
      case "/calendario":
        return { title: "Calendario", subtitle: "Eventos y evaluaciones" };
      case "/calificaciones":
        return { title: "Calificaciones", subtitle: "Boletín y notas recientes" };
      case "/inicio":
      case "/":
      default:
        return { title: "Inicio", subtitle: "5° grado • Turno mañana" };
    }
  };

  const details = getPageDetails();

  return (
    <header className="h-16 border-b border-slate-200/80 bg-white flex items-center justify-between px-8 flex-shrink-0">
      {/* Title & Subtitle */}
      <div>
        <h2 className="text-base font-extrabold text-slate-800 leading-none">
          {details.title}
        </h2>
        <p className="text-[11px] text-slate-400 font-bold mt-1.5 uppercase tracking-wider">
          {details.subtitle}
        </p>
      </div>

      {/* Utilities Container */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            type="search"
            placeholder="Buscar en el campus..."
            className="pl-9 bg-slate-50 border-slate-200 focus-visible:ring-blue-500 focus-visible:ring-offset-0 text-xs text-slate-700 placeholder:text-slate-400 rounded-full h-8.5"
          />
        </div>

        {/* Notifications & Settings Buttons */}
        <div className="flex items-center gap-1.5">
          <button className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-xl relative transition-all cursor-pointer">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
        </div>

        {/* User Card */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
          <div className="text-right">
            <h4 className="text-xs font-extrabold text-slate-800">Sofía Pérez</h4>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">
              Alumno/a
            </p>
          </div>
          <Avatar className="h-9 w-9 border border-slate-200 shadow-sm flex-shrink-0">
            <AvatarFallback className="text-xs font-bold bg-blue-50 text-blue-600">
              SP
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
