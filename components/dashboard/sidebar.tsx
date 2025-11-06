"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Tags, Settings, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "Categories",
    icon: Tags,
    href: "/categories",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-6 flex flex-col h-full bg-gradient-to-b from-card via-card to-muted/20 border-r-2 dark:border-slate-800">
      <div className="px-4 py-2 flex-1">
        <Link href="/dashboard" className="flex items-center pl-3 mb-12">
          <motion.div
            className="relative h-12 w-12 mr-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <TrendingUp className="h-7 w-7 text-white" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              FinTrack
            </h1>
            <p className="text-xs text-muted-foreground">Finance Tracker</p>
          </div>
        </Link>
        <div className="space-y-2">
          {routes.map((route, index) => (
            <motion.div
              key={route.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={route.href}
                className={cn(
                  "text-sm group flex p-4 w-full justify-start font-medium cursor-pointer rounded-xl transition-all duration-200",
                  pathname === route.href
                    ? "text-primary bg-gradient-to-r from-primary/20 to-primary/10 shadow-md border-2 border-primary/30"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5 border-2 border-transparent"
                )}
              >
                <div className="flex items-center flex-1">
                  <route.icon
                    className={cn(
                      "h-5 w-5 mr-3 transition-transform group-hover:scale-110",
                      pathname === route.href && "text-primary"
                    )}
                  />
                  <span className="text-base">{route.label}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="px-4 py-4 border-t dark:border-slate-800">
        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 rounded-xl border dark:border-green-900/30">
          <p className="text-xs font-medium text-muted-foreground mb-1">
            💡 Pro Tip
          </p>
          <p className="text-xs text-muted-foreground">
            Track daily to build better financial habits!
          </p>
        </div>
      </div>
    </div>
  );
}
