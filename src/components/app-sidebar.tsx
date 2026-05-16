import { Link, useRouterState } from "@tanstack/react-router";
import {
  Flame,
  Salad,
  Cookie,
  UtensilsCrossed,
  Cake,
  Coffee,
  GlassWater,
  Wind,
  Gamepad2,
  Soup,
  Sun,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useApp } from "@/lib/app-context";
import logo from "@/assets/torath-logo.png";

export function AppSidebar() {
  const { t, dir } = useApp();
  const currentPath = useRouterState({ select: (s) => s.location.pathname });

  const items = [
    {
      url: "/menu/hot-starters",
      icon: Flame,
      en: "Hot Starters",
      ar: "المقبلات الساخنة",
      color: "text-orange-500",
    },
    {
      url: "/menu/cold-starters",
      icon: Soup,
      en: "Cold Starters",
      ar: "المقبلات الباردة",
      color: "text-cyan-500",
    },
    { url: "/menu/salads", icon: Salad, en: "Salads", ar: "السلطات", color: "text-emerald-500" },
    {
      url: "/menu/breakfast",
      icon: Sun,
      en: "Breakfast",
      ar: "الترويقة",
      color: "text-yellow-500",
    },
    {
      url: "/menu/food",
      icon: UtensilsCrossed,
      en: "Food",
      ar: "مأكولات",
      color: "text-amber-500",
    },
    { url: "/menu/sweets", icon: Cake, en: "Sweets", ar: "الحلويات", color: "text-pink-500" },
    { url: "/menu/coffee", icon: Coffee, en: "Coffee", ar: "القهوة", color: "text-amber-700" },
    {
      url: "/menu/cold-drinks",
      icon: GlassWater,
      en: "Cold Drinks",
      ar: "المشروبات الباردة",
      color: "text-blue-500",
    },
    { url: "/menu/shisha", icon: Wind, en: "Shisha", ar: "الشيشة", color: "text-purple-500" },
    { url: "/menu/games", icon: Gamepad2, en: "Games", ar: "الألعاب", color: "text-indigo-500" },
  ];

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="border-b border-sidebar-border/60 pb-3">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl p-1.5 shadow-inner">
            <img src={logo} alt="Turath" className="h-full w-full drop-shadow" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span
              className="text-base font-bold tracking-widest uppercase"
              style={{ fontFamily: "var(--font-arabic, serif)", letterSpacing: "0.15em" }}
            >
              {t("Turath", "تراث")}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="py-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] tracking-[0.2em] uppercase font-semibold text-sidebar-foreground/40 px-3 mb-1">
            {t("Menu", "القائمة")}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {items.map((item) => {
                const active = currentPath === item.url;
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={t(item.en, item.ar)}
                      className={`rounded-lg transition-all duration-200 ${
                        active
                          ? "bg-primary/10 text-primary font-semibold shadow-sm"
                          : "hover:bg-sidebar-accent/60"
                      }`}
                    >
                      <Link to={item.url} className="flex items-center gap-2.5 px-3 py-2">
                        <item.icon
                          className={`h-4 w-4 shrink-0 transition-colors ${active ? "text-primary" : item.color}`}
                        />
                        <span className="text-sm">{t(item.en, item.ar)}</span>
                        {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/60 pt-3">
        <div className="px-3 py-1 group-data-[collapsible=icon]:hidden">
          <p className="text-[10px] text-sidebar-foreground/40 tracking-wider">
            © {new Date().getFullYear()} {t("Turath Café", "تراث كوفي")}
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
