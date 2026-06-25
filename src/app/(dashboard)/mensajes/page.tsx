"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Smile, Paperclip, MessageSquare, Shield, Megaphone } from "lucide-react";

interface Message {
  sender: string;
  role: string;
  avatar: string;
  content: string;
  time: string;
  isSelf?: boolean;
}

export default function MensajesPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "Dirección",
      role: "Administración",
      avatar: "DI",
      content: "Estimados padres y alumnos, les recordamos que mañana se realizará el acto del 25 de Mayo a las 9:00 hs en el patio principal. Los alumnos deben asistir con uniforme formal.",
      time: "15:30",
    },
    {
      sender: "Seño Laura (Matemática)",
      role: "Docente",
      avatar: "LM",
      content: "Hola Sofía, he subido los resultados del examen de fracciones al campus. ¡Buen trabajo en el examen!",
      time: "16:05",
    },
    {
      sender: "Sofía Pérez",
      role: "Alumno/a",
      avatar: "SP",
      content: "¡Muchas gracias Seño Laura! Voy a revisar las notas.",
      time: "16:15",
      isSelf: true,
    },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setMessages([
      ...messages,
      {
        sender: "Sofía Pérez",
        role: "Alumno/a",
        avatar: "SP",
        content: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSelf: true,
      },
    ]);
    setNewMessage("");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] border border-slate-200/80 rounded-xl bg-white shadow-sm overflow-hidden animate-fade-in">
      {/* Active Channel Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100/80 text-blue-600 rounded-lg">
            <Megaphone className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-800">#anuncios-generales</h2>
            <p className="text-xs text-slate-500">Canal para anuncios institucionales e importantes</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-slate-600">3 en línea</span>
        </div>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 max-w-[80%] ${msg.isSelf ? "ml-auto flex-row-reverse" : "mr-auto"}`}
          >
            <Avatar className="h-9 w-9 border border-slate-200 shadow-sm flex-shrink-0">
              <AvatarFallback className={msg.isSelf ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"}>
                {msg.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <div className={`flex items-baseline gap-2 ${msg.isSelf ? "flex-row-reverse" : ""}`}>
                <span className="text-sm font-bold text-slate-800">{msg.sender}</span>
                <span className="text-[10px] text-slate-400 font-medium">{msg.time}</span>
              </div>
              <div
                className={`p-3.5 rounded-2xl shadow-sm text-sm leading-relaxed ${
                  msg.isSelf
                    ? "bg-blue-600 text-white rounded-tr-none"
                    : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
                }`}
              >
                {msg.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Messages Input Box */}
      <div className="p-4 border-t border-slate-100 bg-white">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 flex-shrink-0 cursor-pointer"
          >
            <Paperclip className="h-5 w-5" />
          </Button>

          <Input
            type="text"
            placeholder="Escribe un mensaje en #anuncios-generales..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 bg-slate-50 border-slate-200 focus-visible:ring-blue-500 focus-visible:ring-offset-0 text-slate-700 placeholder:text-slate-400 h-10"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 flex-shrink-0 cursor-pointer"
          >
            <Smile className="h-5 w-5" />
          </Button>

          <Button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/10 cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
