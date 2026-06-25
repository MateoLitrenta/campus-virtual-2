"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Pin } from "lucide-react";

interface Notice {
  id: string;
  avatar: string;
  avatarBg: string;
  title: string;
  isPinned: boolean;
  content: string;
  author: string;
  timeAgo: string;
}

const notices: Notice[] = [
  {
    id: "1",
    avatar: "DI",
    avatarBg: "bg-slate-100 text-slate-700",
    title: "Acto del 25 de Mayo",
    isPinned: true,
    content: "Las familias están invitadas al acto por el Día de la Revolución de Mayo. Comenzamos 9:00 hs en el patio principal.",
    author: "Dirección",
    timeAgo: "Hace 2 horas",
  },
  {
    id: "2",
    avatar: "DI",
    avatarBg: "bg-slate-100 text-slate-700",
    title: "Campaña de reciclaje",
    isPinned: false,
    content: "Esta semana iniciamos la recolección de tapitas y papel. Cada grado tendrá su contenedor identificado.",
    author: "Dirección",
    timeAgo: "Ayer",
  },
  {
    id: "3",
    avatar: "SE",
    avatarBg: "bg-slate-100 text-slate-700",
    title: "Boletines del 1er trimestre",
    isPinned: false,
    content: "Los boletines estarán disponibles en la sección Calificaciones a partir del lunes.",
    author: "Secretaría",
    timeAgo: "Hace 3 días",
  },
];

export function NoticeboardWidget() {
  return (
    <Card className="border-slate-200/80 shadow-sm rounded-2xl overflow-hidden bg-white">
      <CardHeader className="flex flex-row items-center gap-2.5 pb-3 pt-5 px-6 border-b border-slate-100 bg-slate-50/30">
        <div className="p-2 bg-rose-50 text-rose-500 rounded-xl">
          <Megaphone className="h-5 w-5" />
        </div>
        <CardTitle className="text-base font-bold text-slate-800">
          Información Importante
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-100">
          {notices.map((notice) => (
            <div key={notice.id} className="p-5 flex gap-4 hover:bg-slate-50/50 transition-colors">
              <Avatar className="h-9 w-9 border border-slate-100 flex-shrink-0">
                <AvatarFallback className={`text-xs font-bold ${notice.avatarBg}`}>
                  {notice.avatar}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center flex-wrap gap-2">
                  <h4 className="text-sm font-bold text-slate-800 tracking-tight">
                    {notice.title}
                  </h4>
                  {notice.isPinned && (
                    <Badge variant="secondary" className="bg-slate-100 hover:bg-slate-100 text-slate-500 text-[10px] py-0.5 px-2 font-semibold flex items-center gap-1 border-0">
                      <Pin className="h-2.5 w-2.5 fill-slate-500 text-slate-500" />
                      Fijado
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {notice.content}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                  <span>{notice.author}</span>
                  <span>•</span>
                  <span>{notice.timeAgo}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
