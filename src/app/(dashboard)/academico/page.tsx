import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, FolderOpen, FileText, Download, User } from "lucide-react";

const subjects = [
  {
    name: "Matemáticas",
    teacher: "Seño Laura",
    materials: [
      { title: "Fracciones y decimales.pdf", size: "1.2 MB", type: "PDF" },
      { title: "Práctica de divisiones.pdf", size: "850 KB", type: "PDF" },
    ],
  },
  {
    name: "Ciencias Naturales",
    teacher: "Prof. Martin",
    materials: [
      { title: "El sistema solar - Lectura.pdf", size: "3.4 MB", type: "PDF" },
      { title: "Guía de Experimento de Plantas.pdf", size: "2.1 MB", type: "PDF" },
    ],
  },
  {
    name: "Lengua",
    teacher: "Seño Laura",
    materials: [
      { title: "Comprensión lectora - Cuento corto.pdf", size: "640 KB", type: "PDF" },
    ],
  },
];

export default function AcademicoPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Contenido Académico</h1>
        <p className="text-sm text-slate-500">
          Encuentra el material de estudio, tareas y lecturas organizadas por materia.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, idx) => (
          <Card key={idx} className="border-slate-200/80 shadow-sm hover:shadow-md transition-all">
            <CardHeader className="bg-slate-50/50 pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold text-slate-800">{subject.name}</CardTitle>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <BookOpen className="h-5 w-5" />
                </div>
              </div>
              <CardDescription className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                <User className="h-3.5 w-3.5" />
                <span>{subject.teacher}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1">
                <FolderOpen className="h-3.5 w-3.5" />
                Materiales Disponibles
              </h4>
              <div className="space-y-2">
                {subject.materials.map((file, fIdx) => (
                  <div
                    key={fIdx}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 transition group cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <FileText className="h-4.5 w-4.5 text-blue-500 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-700 truncate max-w-[150px] sm:max-w-[200px]">
                          {file.title}
                        </p>
                        <span className="text-[10px] text-slate-400">{file.size}</span>
                      </div>
                    </div>
                    <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
