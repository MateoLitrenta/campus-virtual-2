import React from "react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Pin } from "lucide-react";

export async function NoticeboardWidget() {
  const supabase = await createClient();
  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .in("type", ["school_act", "administrative"])
    .order("event_date", { ascending: true })
    .limit(5);

  if (error) {
    console.error("Error fetching noticeboard events:", error);
  }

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
          {!events || events.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm font-medium">
              No hay avisos ni información importante por el momento.
            </div>
          ) : (
            events.map((event, index) => {
              const isPinned = index === 0;
              const isSchoolAct = event.type === "school_act";
              const authorLabel = isSchoolAct ? "Comunidad Escolar" : "Dirección";
              const avatarCode = isSchoolAct ? "AC" : "DI";
              const avatarBg = isSchoolAct
                ? "bg-amber-100 text-amber-700"
                : "bg-slate-100 text-slate-700";

              let formattedDate = event.event_date;
              try {
                // If event_date is YYYY-MM-DD, append T00:00:00 to prevent UTC offset day rollback
                const dateString = event.event_date.includes("T")
                  ? event.event_date
                  : `${event.event_date}T00:00:00`;
                const dateObj = new Date(dateString);
                if (!isNaN(dateObj.getTime())) {
                  formattedDate = dateObj.toLocaleDateString("es-AR", {
                    day: "numeric",
                    month: "long",
                  });
                }
              } catch {
                // Fallback to raw date string
              }

              return (
                <div
                  key={event.id}
                  className="p-5 flex gap-4 hover:bg-slate-50/50 transition-colors"
                >
                  <Avatar className="h-9 w-9 border border-slate-100 flex-shrink-0">
                    <AvatarFallback className={`text-xs font-bold ${avatarBg}`}>
                      {avatarCode}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center flex-wrap gap-2">
                      <h4 className="text-sm font-bold text-slate-800 tracking-tight">
                        {event.title}
                      </h4>
                      {isPinned && (
                        <Badge
                          variant="secondary"
                          className="bg-slate-100 hover:bg-slate-100 text-slate-500 text-[10px] py-0.5 px-2 font-semibold flex items-center gap-1 border-0"
                        >
                          <Pin className="h-2.5 w-2.5 fill-slate-500 text-slate-500" />
                          Fijado
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {event.description || "Sin descripción disponible."}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium capitalize">
                      <span>{authorLabel}</span>
                      <span>•</span>
                      <span>{formattedDate}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
