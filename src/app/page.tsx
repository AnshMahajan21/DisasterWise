import DashboardClient from '@/components/dashboard/DashboardClient';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-slate-50 dark:bg-slate-900/50">
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <DashboardClient />
      </main>
    </div>
  );
}
