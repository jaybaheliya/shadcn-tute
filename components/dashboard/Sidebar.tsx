"use client";

import { useState } from "react";
import {
  BarChart3,
  CreditCard,
  LayoutGrid,
  Package,
  Receipt,
  Settings,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { WORKSPACE } from "@/lib/dashboard-data";
import styles from "./Sidebar.module.scss";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", href: "#overview", icon: LayoutGrid },
  { id: "orders", label: "Orders", href: "#orders", icon: Receipt, count: "184" },
  { id: "channels", label: "Channels", href: "#channels", icon: BarChart3 },
  { id: "products", label: "Products", href: "#targets", icon: Package, count: "26" },
  { id: "payouts", label: "Payouts", href: "#overview", icon: CreditCard },
  { id: "settings", label: "Settings", href: "#overview", icon: Settings },
] as const;

export function Sidebar() {
  const [activeId, setActiveId] = useState<string>("overview");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  function handleThemeChange(checked: boolean) {
    setDarkMode(checked);
    document.documentElement.classList.toggle("dark", checked);
  }

  return (
    <aside className={styles.sidebar} aria-label="Workspace navigation">
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true">
            D
          </span>
          <div className={styles.brandText}>
            <span className={styles.brandName}>{WORKSPACE.name}</span>
            <span className={styles.brandSub}>{WORKSPACE.location} · Admin</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`${styles.navItem} ${
                  isActive ? styles.navItemActive : ""
                }`}
              >
                <span className={styles.navLeft}>
                  <Icon />
                  <span>{item.label}</span>
                </span>
                {"count" in item && item.count ? (
                  <span className={styles.navCount}>{item.count}</span>
                ) : (
                  <span className={styles.navDot} />
                )}
              </a>
            );
          })}
        </nav>
      </div>

      <div className={styles.footer}>
        <div className={styles.themeRow}>
          <label htmlFor="dark-mode-switch" className="cursor-pointer">
            Dark mode
          </label>
          <Switch
            id="dark-mode-switch"
            size="sm"
            checked={darkMode}
            onCheckedChange={handleThemeChange}
          />
        </div>

        <Separator />

        <div className={styles.statusRow}>
          <span className={styles.statusLabel}>
            <span className={styles.statusPulse} aria-hidden="true" />
            {WORKSPACE.environment}
          </span>
          <span className={styles.statusMeta}>v2.4</span>
        </div>

        <div className={styles.operatorRow}>
          <Avatar size="sm">
            <AvatarFallback>{WORKSPACE.operatorInitials}</AvatarFallback>
          </Avatar>
          <div className={styles.operatorMeta}>
            <span className={styles.operatorName}>{WORKSPACE.operatorName}</span>
            <span className={styles.operatorRole}>{WORKSPACE.operatorRole}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
