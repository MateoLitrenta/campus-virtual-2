"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  Calendar,
  ChevronDown,
  Hash,
  MessageSquare,
  GraduationCap
} from "lucide-react";

interface MenuItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

const mainMenuItems: MenuItem[] = [
  {
    title: "Inicio",
    href: "/inicio",
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    title: "Contenido Académico",
    href: "/academico",
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    title: "Calificaciones",
    href: "/calificaciones",
    icon: <Award className="h-5 w-5" />,
  },
  {
    title: "Calendario",
    href: "/calendario",
    icon: <Calendar className="h-5 w-5" />,
  },
];

interface ChannelItem {
  name: string;
  href: string;
  unreadCount?: number;
}

const channels: ChannelItem[] = [
  { name: "anuncios-generales", href: "/mensajes?channel=general", unreadCount: 3 },
  { name: "matematica-5to", href: "/mensajes?channel=math" },
  { name: "ciencias-5to", href: "/mensajes?channel=science", unreadCount: 1 },
  { name: "eventos-escolares", href: "/mensajes?channel=events" },
];

interface DirectMessageItem {
  initials: string;
  name: string;
  role: string;
  href: string;
  unreadCount?: number;
  online?: boolean;
}

const directMessages: DirectMessageItem[] = [
  { initials: "LM", name: "Seño Laura (Matemática)", role: "Docente", href: "/mensajes?dm=laura", unreadCount: 2, online: true },
  { initials: "MC", name: "Prof. Martin (Ciencias)", role: "Docente", href: "/mensajes?dm=martin" },
  { initials: "FG", name: "Familia Gómez", role: "Padre", href: "/mensajes?dm=gomez" },
  { initials: "DI", name: "Dirección", role: "Administración", href: "/mensajes?dm=director", unreadCount: 1, online: true },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 border-r border-slate-200/80 bg-white h-screen flex flex-col flex-shrink-0">
      {/* Brand Header */}
      <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
        <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/10">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-sm font-extrabold text-slate-800 leading-tight">Campus Virtual</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Escuela San Martín</p>
        </div>
      </div>

      {/* Navigation Areas */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-7">
        {/* Main Menu */}
        <div className="space-y-1">
          <p className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest px-3 mb-2">
            Menú Principal
          </p>
          {mainMenuItems.map((item) => {
            const isActive = pathname === item.href || (item.href === "/inicio" && pathname === "/");
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 group cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                <span className={isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600 transition-colors"}>
                  {item.icon}
                </span>
                {item.title}
              </Link>
            );
          })}
        </div>

        {/* Slack-style Channels */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <ChevronDown className="h-3 w-3 text-slate-400" />
              Canales
            </span>
          </div>
          {channels.map((chan) => (
            <Link
              key={chan.name}
              href={chan.href}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition group cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Hash className="h-4 w-4 text-slate-400 group-hover:text-slate-500 flex-shrink-0" />
                <span className="truncate">{chan.name}</span>
              </span>
              {chan.unreadCount && (
                <Badge className="bg-blue-600 text-white h-4.5 min-w-4.5 flex items-center justify-center p-0 text-[10px] font-bold rounded-full border-0">
                  {chan.unreadCount}
                </Badge>
              )}
            </Link>
          ))}
        </div>

        {/* Direct Messages */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <ChevronDown className="h-3 w-3 text-slate-400" />
              Mensajes Directos
            </span>
          </div>
          {directMessages.map((dm) => (
            <Link
              key={dm.name}
              href={dm.href}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition group cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Avatar className="h-6 w-6 border border-slate-100 flex-shrink-0">
                  <AvatarFallback className="text-[9px] font-bold bg-slate-100 text-slate-600">
                    {dm.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="truncate">
                  <p className="truncate">{dm.name}</p>
                </div>
              </div>
              {dm.unreadCount && (
                <Badge className="bg-blue-600 text-white h-4.5 min-w-4.5 flex items-center justify-center p-0 text-[10px] font-bold rounded-full border-0">
                  {dm.unreadCount}
                </Badge>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
