'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { SidebarNav } from './SidebarNav';
import { Logo } from './Logo';
import AlertNotifications from '../dashboard/AlertNotifications';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="w-20 h-20" />
            <div>
              <h1 className="text-2xl font-bold font-headline">Disaster wise</h1>
              <p className="text-xs text-muted-foreground">Stay informed, stay safe.</p>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:hidden">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <Logo className="w-12 h-12" />
            <h1 className="text-xl font-bold font-headline">Disaster wise</h1>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto relative">
          {children}
          <AlertNotifications />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
