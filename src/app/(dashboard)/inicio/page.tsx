"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NoticeboardWidget } from "@/components/widgets/NoticeboardWidget";
import { UpcomingEventsWidget } from "@/components/widgets/UpcomingEventsWidget";
import { GradesWidget } from "@/components/widgets/GradesWidget";
import { SlidersHorizontal } from "lucide-react";

interface StatCardProps {
  value: string | number;
  label: string;
  colorClass?: string;
}

function StatCard({ value, label, colorClass = "text-slate-800" }: StatCardProps) {
  return (
    <Card className="border-slate-200/80 shadow-sm hover:shadow transition-all bg-white rounded-2xl">
      <CardContent className="p-5 flex flex-col justify-between">
        <span className={`text-3xl font-extrabold tracking-tight ${colorClass}`}>
          {value}
        </span>
        <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
          {label}
        </span>
      </CardContent>
    </Card>
  );
}

export default function InicioPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            ¡Hola, Sofía! 👋
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Esto es lo que sucede hoy en el campus.
          </p>
        </div>
        <Button
          variant="outline"
          className="border-slate-200 hover:bg-slate-50 hover:text-slate-800 text-xs font-bold gap-1.5 self-start sm:self-auto rounded-xl px-4 py-2 cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
          Personalizar tablero
        </Button>
      </div>

      {/* Summary KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard value="2" label="Tareas pendientes" colorClass="text-blue-600" />
        <StatCard value="2" label="Próximos exámenes" colorClass="text-red-500" />
        <StatCard value="8.6" label="Promedio general" colorClass="text-emerald-600" />
        <StatCard value="7" label="Mensajes sin leer" colorClass="text-indigo-600" />
      </div>

      {/* Two Column Dashboard Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Double-Column Area */}
        <div className="lg:col-span-2 space-y-6">
          <NoticeboardWidget />
          <GradesWidget />
        </div>

        {/* Right Single-Column Area */}
        <div className="lg:col-span-1">
          <UpcomingEventsWidget />
        </div>
      </div>
    </div>
  );
}
