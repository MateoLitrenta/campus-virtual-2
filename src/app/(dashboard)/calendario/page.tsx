import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, MapPin, Award } from "lucide-react";

interface SchoolEvent {
  title: string;
  type: string;
  typeColor: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

const eventsList: SchoolEvent[] = [
  {
    title: "Acto escolar del Día de la Patria",
    type: "Acto Escolar",
    typeColor: "bg-emerald-500",
    date: "Viernes, 25 de Mayo",
    time: "09:00 hs - 11:30 hs",
    location: "Patio Central",
    description: "Conmemoración de la Revolución de Mayo con la participación especial de los alumnos de 5° grado.",
  },
  {
    title: "Examen Trimestral de Matemáticas",
    type: "Examen",
    typeColor: "bg-rose-500",
    date: "Martes, 12 de Junio",
    time: "08:30 hs - 10:00 hs",
    location: "Aula 5° A",
    description: "Evaluación sobre fracciones, operaciones aritméticas mixtas y problemas lógicos.",
  },
  {
    title: "Reunión General de Padres de Fin de Trimestre",
    type: "Reunión",
    typeColor: "bg-amber-500",
    date: "Miércoles, 19 de Junio",
    time: "18:00 hs - 19:30 hs",
    location: "Salón de Actos",
    description: "Entrega de boletines informativos y charla sobre el desempeño general académico del primer trimestre.",
  },
];

export default function CalendarioPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Calendario Escolar</h1>
        <p className="text-sm text-slate-500">
          Revisa las fechas clave de exámenes, reuniones de padres, feriados y actos escolares.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main events list */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-blue-500" />
            Próximos Eventos
          </h2>

          {eventsList.map((event, idx) => (
            <Card key={idx} className="border-slate-200/80 hover:border-slate-300 transition-colors shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-wider ${event.typeColor}`}>
                    {event.type}
                  </span>
                  <div className="flex items-center text-xs text-slate-400 gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{event.time}</span>
                  </div>
                </div>
                <CardTitle className="text-base font-bold text-slate-800 mt-2">{event.title}</CardTitle>
                <CardDescription className="text-slate-500 text-xs font-semibold flex items-center gap-1.5 mt-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  <span>{event.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {event.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Informational card */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Award className="h-5 w-5 text-indigo-500" />
            Fechas Destacadas
          </h2>
          <Card className="border-slate-200/80 bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CalendarIcon className="h-24 w-24" />
            </div>
            <CardHeader>
              <CardTitle className="text-base font-bold">1er Trimestre</CardTitle>
              <CardDescription className="text-indigo-200/70 text-xs font-medium">
                Cronograma de Evaluaciones
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3.5 text-xs text-indigo-100/90">
              <div className="flex justify-between border-b border-indigo-900/60 pb-2">
                <span>Cierre de Notas</span>
                <span className="font-bold text-white">08 de Junio</span>
              </div>
              <div className="flex justify-between border-b border-indigo-900/60 pb-2">
                <span>Entrega de Boletines</span>
                <span className="font-bold text-white">19 de Junio</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>Inicio 2do Trimestre</span>
                <span className="font-bold text-white">22 de Junio</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
