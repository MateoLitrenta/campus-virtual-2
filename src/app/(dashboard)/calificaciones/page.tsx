import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Award, BookOpen, AlertTriangle } from "lucide-react";

interface SubjectGrade {
  subject: string;
  grades: { name: string; score: number; max: number; date: string }[];
}

const detailedGrades: SubjectGrade[] = [
  {
    subject: "Matemáticas",
    grades: [
      { name: "Fracciones y Decimales", score: 9, max: 10, date: "18/05/2026" },
      { name: "Práctica de Divisiones", score: 8.5, max: 10, date: "02/05/2026" },
      { name: "Geometría Básica", score: 10, max: 10, date: "15/04/2026" },
    ],
  },
  {
    subject: "Lengua",
    grades: [
      { name: "Comprensión Lectora", score: 8, max: 10, date: "15/05/2026" },
      { name: "Ortografía y Vocabulario", score: 9, max: 10, date: "22/04/2026" },
    ],
  },
  {
    subject: "Ciencias Naturales",
    grades: [
      { name: "El Sistema Solar", score: 10, max: 10, date: "12/05/2026" },
      { name: "Reino Vegetal y Animal", score: 7, max: 10, date: "10/04/2026" },
    ],
  },
];

export default function CalificacionesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mis Calificaciones</h1>
        <p className="text-sm text-slate-500">
          Revisa el detalle de tus notas del primer trimestre por materia y evaluación.
        </p>
      </div>

      <div className="space-y-6">
        {detailedGrades.map((subjectData, idx) => (
          <Card key={idx} className="border-slate-200/80 shadow-sm overflow-hidden bg-white">
            <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <BookOpen className="h-4.5 w-4.5 text-blue-500" />
                  {subjectData.subject}
                </CardTitle>
                <CardDescription className="text-slate-400 text-xs mt-1">Primer Trimestre</CardDescription>
              </div>
              <div className="text-right">
                <span className="text-sm font-extrabold text-slate-500">Promedio Materia: </span>
                <span className="text-sm font-extrabold text-emerald-600">
                  {(subjectData.grades.reduce((acc, curr) => acc + curr.score, 0) / subjectData.grades.length).toFixed(1)}/10
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-slate-50/20">
                    <TableRow>
                      <TableHead className="px-6 py-3 font-bold text-slate-400 h-10">Evaluación</TableHead>
                      <TableHead className="px-6 py-3 font-bold text-slate-400 text-center h-10">Fecha</TableHead>
                      <TableHead className="px-6 py-3 font-bold text-slate-400 text-right h-10">Nota</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subjectData.grades.map((grade, gIdx) => (
                      <TableRow key={gIdx} className="hover:bg-slate-50/50 transition-colors">
                        <TableCell className="px-6 py-4 font-bold text-slate-800">{grade.name}</TableCell>
                        <TableCell className="px-6 py-4 text-slate-500 text-center">{grade.date}</TableCell>
                        <TableCell className="px-6 py-4 text-right">
                          <span className={`font-extrabold px-2.5 py-1 rounded-full text-xs ${
                            grade.score >= 8
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100/50"
                              : grade.score >= 6
                              ? "bg-amber-50 text-amber-700 border border-amber-100/50"
                              : "bg-rose-50 text-rose-700 border border-rose-100/50"
                          }`}>
                            {grade.score}/{grade.max}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
