
'use client';

import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  LifeBuoy,
  ShieldCheck,
  AlertTriangle,
  User,
  LogIn,
  UserPlus,
  Home,
  ShieldAlert,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { useUser } from '@/firebase';
import { useDoc, useMemoFirebase } from '@/firebase';
import { doc, getFirestore } from 'firebase/firestore';
import { useFirebase } from '@/firebase';
import { Skeleton } from '../ui/skeleton';

export function SidebarNav() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirebase();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<{ userType: string }>(userProfileRef);

  const navItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/modules', label: 'Learn', icon: BookOpen },
    { href: '/risk-assessment', label: 'Risk Assessment', icon: ShieldCheck },
    { href: '/emergency-plan', label: 'Emergency Plan', icon: ClipboardList },
    { href: '/resources', label: 'Resources', icon: LifeBuoy },
    { href: '/alerts', label: 'Alerts', icon: AlertTriangle },
  ];

  const adminNavItems = [
    { href: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
  ];

  const authNavItems = [
    { href: '/profile', label: 'Profile', icon: User },
  ];

  const unauthNavItems = [
    { href: '/login/student', label: 'Login (Student)', icon: LogIn },
    { href: '/login/admin', label: 'Login (Admin)', icon: LogIn },
    { href: '/register/student', label: 'Register', icon: UserPlus },
  ];

  const renderNavItems = (items: { href: string; label: string; icon: React.ElementType }[]) => {
    return items.map((item) => (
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
    ));
  };
  
  if (isUserLoading || (user && isProfileLoading)) {
      return (
          <SidebarMenu>
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
          </SidebarMenu>
      )
  }

  return (
    <SidebarMenu>
      {renderNavItems(navItems)}
      {user && userProfile?.userType === 'admin' && renderNavItems(adminNavItems)}
      {user && renderNavItems(authNavItems)}
      {!user && renderNavItems(unauthNavItems)}
    </SidebarMenu>
  );
}
