'use client';
import {useSearchParams} from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Mail,
  Users,
  type LucideIcon
} from 'lucide-react';

export default function DashboardLayout({
  children,
  ...slots
}: {
  children: React.ReactNode;
  [key: string]: React.ReactNode;
}) {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab');
  const currentTab = tab ?? 'dashboard';

  const navItems = [
    {
      label: 'Introduction',
      href: '/frontend-ux',
      tab: 'dashboard',
      icon: LayoutDashboard
    },
    {
      label: 'Accessibility',
      href: '/frontend-ux?tab=accessibility',
      tab: 'accessibility',
      icon: Mail
    },
    {label: 'Design Systems', href: '/frontend-ux?tab=design-systems', tab: 'design-systems', icon: Users},
  ] satisfies {label: string; href: string; tab: string; icon: LucideIcon}[];

  return (
    <div className="flex min-h-screen cursor-default bg-slate-50">
      <aside className="hidden w-72 border-r border-slate-200 bg-white/90 sm:block">
        <div className="sticky top-0 p-5">
          <p className="mb-6 pl-4 text-xs font-bold uppercase tracking-[0.14em] text-orange-500">
            DOCUMENTATION
          </p>
          <nav className="flex flex-col gap-1">
            {navItems.map(item => {
              const isActive = currentTab === item.tab;
              const Icon = item.icon;

              return (
                <Link
                  key={item.tab}
                  href={item.href}
                  className={`group relative flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={2}
                    className={`mr-2 transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-500 group-hover:text-orange-800'
                    }`}
                  />
                  <span>{item.label}</span>
                  <span
                    className={`ml-auto h-1.5 w-1.5 rounded-full transition-opacity duration-200 ${
                      isActive ? 'bg-white/80 opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 bg-slate-100/70">
        {tab && slots[tab] ? slots[tab] : children}
      </main>
    </div>
  );
}
