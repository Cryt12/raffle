import {
  Gauge,
  History,
  PlayCircle,
  Settings,
  Sparkles,
  Ticket,
} from "lucide-react";
import type { ReactNode } from "react";
import type { AppPage } from "../App";

interface LayoutProps {
  activePage: AppPage;
  onPageChange: (page: AppPage) => void;
  children: ReactNode;
}

const navItems: Array<{
  label: string;
  page: AppPage;
  icon: typeof Gauge;
}> = [
  { label: "Dashboard", page: "dashboard", icon: Gauge },
  { label: "Live Draw", page: "live", icon: PlayCircle },
  { label: "History", page: "history", icon: History },
  { label: "Settings", page: "settings", icon: Settings },
];

export const Layout = ({ activePage, onPageChange, children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      <div className="fixed inset-0 -z-10 broadcast-bg" />
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-72 border-r border-gold-400/20 bg-navy-900/80 backdrop-blur-xl lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-gold-400/20 p-8">
            <div className="flex items-center gap-3 text-gold-400">
              <Ticket className="h-8 w-8" />
              <span className="text-xl font-black">Lucky Stub</span>
            </div>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
              Broadcast Pro
            </p>
          </div>

          <nav className="flex-1 space-y-2 p-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => onPageChange(item.page)}
                  className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-left text-base font-bold transition ${
                    active
                      ? "bg-gold-400/15 text-gold-400 ring-1 ring-gold-400/40"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="p-5">
            <button
              type="button"
              onClick={() => onPageChange("live")}
              className="gold-button w-full justify-center"
            >
              <Sparkles className="h-5 w-5" />
              New Draw
            </button>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-gold-400/20 bg-navy-950/85 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onPageChange("dashboard")}
            className="flex items-center gap-2 text-gold-400"
          >
            <Ticket className="h-6 w-6" />
            <span className="font-black">Lucky Stub Draw</span>
          </button>
          <button type="button" onClick={() => onPageChange("live")} className="gold-button px-3 py-2">
            <PlayCircle className="h-4 w-4" />
            Draw
          </button>
        </div>
        <nav className="mt-3 grid grid-cols-4 gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onPageChange(item.page)}
                className={`flex min-h-12 items-center justify-center rounded-md border text-xs font-bold ${
                  active
                    ? "border-gold-400/60 bg-gold-400/15 text-gold-400"
                    : "border-white/10 bg-white/5 text-slate-300"
                }`}
                aria-label={item.label}
              >
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
        </nav>
      </header>

      <main className="px-4 py-6 sm:px-6 lg:ml-72 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
};
