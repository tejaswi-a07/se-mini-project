
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { useEffect } from 'react';
import { SidebarProvider } from './ui/sidebar';
import { SideNav } from './side-nav';
import { Header } from './header';
import { Loader2 } from 'lucide-react';

const publicPaths = ['/login', '/signup'];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isUserLoading) return; // Don't do anything while loading

    const isPublicPath = publicPaths.includes(pathname);

    if (!user && !isPublicPath) {
      // If not logged in and not on a public page, redirect to login
      router.push('/login');
    } else if (user && isPublicPath) {
      // If logged in and on a public page, redirect to dashboard
      router.push('/');
    }
  }, [user, isUserLoading, pathname, router]);
  
  if (isUserLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If we are redirecting, show a loader
  if ((!user && !publicPaths.includes(pathname)) || (user && publicPaths.includes(pathname))) {
     return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  if (publicPaths.includes(pathname)) {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <SideNav />
        <div className="flex flex-1 flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 pt-6 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
