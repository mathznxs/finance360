"use client";

import { sidebarLinks, bottomLinks, type SidebarLink } from "@/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  user?: {
    name: string;
    email: string;
    avatar_url?: string;
  } | null;
}

const NavItem = ({
  item,
  isActive,
  isCollapsed,
}: {
  item: SidebarLink;
  isActive: boolean;
  isCollapsed: boolean;
}) => {
  const Icon = item.icon;

  return (
    <Link
      href={item.route}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-200",
        isCollapsed ? "justify-center" : "justify-start",
        isActive
          ? "bg-primary/15 text-primary glow-primary"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      )}
    >
      {/* Active indicator */}
      {isActive && (
        <div className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
      )}

      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          isActive ? "bg-primary/20" : "bg-transparent group-hover:bg-secondary"
        )}
      >
        <Icon
          className={cn(
            "h-5 w-5 transition-colors",
            isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
          )}
        />
      </div>

      {!isCollapsed && (
        <span className="text-sm font-medium">{item.label}</span>
      )}

      {/* Badge */}
      {item.badge && item.badge > 0 && !isCollapsed && (
        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground">
          {item.badge > 99 ? "99+" : item.badge}
        </span>
      )}

      {/* Tooltip for collapsed state */}
      {isCollapsed && (
        <div className="absolute left-full ml-2 hidden rounded-lg bg-popover px-3 py-2 text-sm font-medium text-popover-foreground shadow-lg group-hover:block">
          {item.label}
        </div>
      )}
    </Link>
  );
};

const Sidebar = ({ user }: SidebarProps) => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "sticky left-0 top-0 z-40 hidden h-screen flex-col border-r border-sidebar-border bg-sidebar md:flex",
        "transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-72"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary glow-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground">DisciplineOS</span>
              <span className="text-xs text-muted-foreground">Sistema de Vida</span>
            </div>
          )}
        </Link>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Menu
            </p>
          )}
          {sidebarLinks.map((item) => {
            const isActive =
              pathname === item.route || pathname.startsWith(`${item.route}/`);
            return (
              <NavItem
                key={item.route}
                item={item}
                isActive={isActive}
                isCollapsed={isCollapsed}
              />
            );
          })}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-sidebar-border p-3">
        <div className="space-y-1">
          {bottomLinks.map((item) => {
            const isActive = pathname === item.route;
            return (
              <NavItem
                key={item.route}
                item={item}
                isActive={isActive}
                isCollapsed={isCollapsed}
              />
            );
          })}
        </div>

        {/* User section */}
        {user && (
          <div
            className={cn(
              "mt-3 flex items-center gap-3 rounded-xl bg-secondary/50 p-3",
              isCollapsed && "justify-center p-2"
            )}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-white">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>
            {!isCollapsed && (
              <div className="flex-1 truncate">
                <p className="truncate text-sm font-medium text-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
