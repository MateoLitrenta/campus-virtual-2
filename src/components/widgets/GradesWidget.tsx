"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, ArrowRight } from "lucide-react";

interface GradeItem {
  id: string;
  subject: string;
  topic: string;
  date: string;
  score: string;
  badgeStyle: string;
}

const grades: GradeItem[] = [
  {
    id: "1",
    subject: "Matemáticas",
    topic: "Fracciones — Examen",
    date: "18 may",
    score: "9/10",
    badgeStyle: "bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-100/50",
  },
  {
    id: "2",
    subject: "Lengua",
    topic: "Comprensión lectora",
    date: "15 may",
    score: "8/10",
    badgeStyle: "bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-100/50",
  },
  {
    id: "3",
    subject: "Ciencias Naturales",
    topic: "El sistema solar",
    date: "12 may",
    score: "10/10",
    badgeStyle: "bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-100/50",
  },
  {
    id: "4",
    subject: "Ciencias Sociales",
    topic: "Mapas de Argentina",
    date: "9 may",
    score: "7/10",
    badgeStyle: "bg-rose-50 text-rose-700 hover:bg-rose-50 border-rose-100/50",
  },
];

export function GradesWidget() {
  return (
    <Card className="border-slate-200/80 shadow-sm rounded-2xl overflow-hidden bg-white">
      <CardHeader className="flex flex-row items-center gap-2.5 pb-4 pt-5 px-6 border-b border-slate-100 bg-slate-50/30">
        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
          <GraduationCap className="h-5 w-5" />
        </div>
        <CardTitle className="text-base font-bold text-slate-800">
          Calificaciones recientes
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-2.5">
          {grades.map((grade) => (
            <div
              key={grade.id}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-white hover:bg-slate-50/30 hover:border-slate-200/60 transition-all duration-200 group cursor-pointer"
            >
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800 tracking-tight">
                  {grade.subject}
                </h4>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  {grade.topic} — {grade.date}
                </p>
              </div>
              <Badge className={`text-xs font-bold border py-1 px-3 rounded-full ${grade.badgeStyle}`}>
                {grade.score}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="py-3 px-6 border-t border-slate-100 bg-slate-50/30">
        <Link
          href="/academico"
          className="text-xs font-bold text-slate-600 hover:text-blue-600 flex items-center gap-1.5 transition-colors group"
        >
          Ver todas las calificaciones
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </CardFooter>
    </Card>
  );
}
