"use client";

import Link from "next/link";
import { Calendar, ArrowRight, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Event {
  id: string;
  title: string;
  description: string | null;
  start_time: string;
  end_time: string | null;
  all_day: boolean;
  color: string;
  category: string;
}

interface CalendarWidgetProps {
  events: Event[];
}

const formatTime = (dateStr: string) => {
  return new Date(dateStr).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return "Hoje";
  }
  if (date.toDateString() === tomorrow.toDateString()) {
    return "Amanhã";
  }
  return date.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
};

export function CalendarWidget({ events }: CalendarWidgetProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning/10">
            <Calendar className="h-5 w-5 text-warning" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Agenda</h3>
            <p className="text-sm text-muted-foreground">{events.length} próximos eventos</p>
          </div>
        </div>
        <Link href="/calendar">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            Ver agenda
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Events List */}
      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Calendar className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-medium text-foreground">Agenda livre</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Nenhum evento programado.
          </p>
          <Link href="/calendar/new">
            <Button className="mt-4" variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Criar evento
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex gap-4 rounded-xl border border-border/50 bg-secondary/30 p-4 transition-all hover:border-primary/50"
            >
              {/* Color indicator */}
              <div
                className="w-1 shrink-0 rounded-full"
                style={{ backgroundColor: event.color }}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{event.title}</p>
                    {event.description && (
                      <p className="mt-0.5 text-sm text-muted-foreground truncate">
                        {event.description}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-lg bg-secondary px-2 py-1 text-xs text-muted-foreground">
                    {formatDate(event.start_time)}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {event.all_day ? (
                    <span>Dia inteiro</span>
                  ) : (
                    <span>
                      {formatTime(event.start_time)}
                      {event.end_time && ` - ${formatTime(event.end_time)}`}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Add event button */}
          <Link href="/calendar/new">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              <Plus className="h-4 w-4" />
              Adicionar evento
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
