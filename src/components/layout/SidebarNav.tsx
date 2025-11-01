'use client';

import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  LifeBuoy,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/modules', label: 'Learn', icon: BookOpen },
  { href: '/risk-assessment', label: 'Risk Assessment', icon: ShieldCheck },
  { href: '/emergency-plan', label: 'Emergency Plan', icon: ClipboardList },
  { href: '/resources', label: 'Resources', icon: LifeBuoy },
  { href: '/alerts', label: 'Alerts', icon: AlertTriangle },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={{ children: item.label }}
          >
            <a href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
