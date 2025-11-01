'use client';

import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  LifeBuoy,
  ShieldCheck,
  User,
  LogOut,
  LogIn,
  Megaphone,
  UserPlus,
  AlertTriangle,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { useFirebase, useUser, useDoc, useMemoFirebase } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';
import { doc } from 'firebase/firestore';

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
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirebase();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userProfile } = useDoc(userDocRef);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
  };

  const isAdmin = userProfile?.userType === 'admin';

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

      {isAdmin && (
         <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/admin/dashboard'}
              tooltip={{ children: 'Admin Dashboard' }}
            >
              <a href="/admin/dashboard">
                <Megaphone />
                <span>Admin Dashboard</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
      )}

      <div className="mt-auto" />
      {isUserLoading ? (
        <></>
      ) : user ? (
        <>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === '/profile'} tooltip={{children: 'Profile'}}>
              <a href="/profile">
                <User />
                <span>Profile</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} tooltip={{children: 'Logout'}}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </>
      ) : (
        <>
           <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/login')} tooltip={{children: 'Login'}}>
              <a href="/login/student">
                <LogIn />
                <span>Login</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/register')} tooltip={{children: 'Register'}}>
              <a href="/register/student">
                <UserPlus />
                <span>Register</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </>
      )}
    </SidebarMenu>
  );
}
