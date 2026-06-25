"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";

interface EventItem {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  subject: string;
  dotColor: string;
}

const events: EventItem[] = [
  {
    id: "1",
    day: "6",
    month: "MAY",
    title: "Tarea de Ciencias",
    time: "Entrega 23:59",
    subject: "Ciencias Naturales",
    dotColor: "bg-blue-500", // blue for tasks
  },
  {
    id: "2",
    day: "12",
    month: "MAY",
    title: "Examen de Matemática",
    time: "08:30",
    subject: "Matemáticas",
    dotColor: "bg-red-500", // red for exams
  },
  {
    id: "3",
    day: "14",
    month: "MAY",
    title: "Lectura: Capítulo 4",
    time: "Entrega 23:59",
    subject: "Lengua",
    dotColor: "bg-blue-500",
  },
  {
    id: "4",
    day: "19",
    month: "MAY",
    title: "Reunión de Padres",
    time: "18:00",
    subject: "Dirección",
    dotColor: "bg-emerald-500", // green for administrative/general
  },
  {
    id: "5",
    day: "21",
    month: "MAY",
    title: "Examen de Lengua",
    time: "10:00",
    subject: "Lengua",
    dotColor: "bg-red-500",
  },
];

export function UpcomingEventsWidget() {
  return (
    <Card className="border-slate-200/80 shadow-sm rounded-2xl overflow-hidden bg-white flex flex-col h-full">
      <CardHeader className="flex flex-row items-center gap-2.5 pb-4 pt-5 px-6 border-b border-slate-100 bg-slate-50/30">
        <div className="p-2 bg-blue-50/80 text-blue-600 rounded-xl">
          <Calendar className="h-5 w-5" />
        </div>
        <CardTitle className="text-base font-bold text-slate-800">
          Próximos eventos
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <div className="divide-y divide-slate-100">
          {events.map((event) => (
            <div key={event.id} className="p-4 flex items-center justify-between hover:bg-slate-50/30 transition-colors">
              <div className="flex items-center gap-3.5">
                {/* Date Square */}
                <div className="flex flex-col items-center justify-center h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 flex-shrink-0 text-center">
                  <span className="text-sm font-extrabold text-slate-800 leading-none">
                    {event.day}
                  </span>
                  <span className="text-[9px] font-extrabold text-slate-400 mt-1 uppercase tracking-wider leading-none">
                    {event.month}
                  </span>
                </div>
                {/* Event text details */}
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                    {event.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                    {event.time} • {event.subject}
                  </p>
                </div>
              </div>
              {/* Dot indicator */}
              <div className={`h-2.5 w-2.5 rounded-full ${event.dotColor} flex-shrink-0`} />
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="py-3 px-6 border-t border-slate-100 bg-slate-50/30">
        <Link
          href="/calendario"
          className="text-xs font-bold text-slate-600 hover:text-blue-600 flex items-center gap-1.5 transition-colors group"
        >
          Ver calendario completo
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </CardFooter>
    </Card>
  );
}
