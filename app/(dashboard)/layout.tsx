import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-72 flex-col fixed inset-y-0 z-40">
        <Sidebar />
      </div>
      
      {/* Main Content */}
      <main className="flex-1 pl-72 bg-gradient-to-br from-background via-background to-muted/20">
        <Header />
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
