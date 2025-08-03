import AppSidebar from "@/components/app-sidebar";
import Header from "@/components/header";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full flex-1">
        <div className="flex justify-start items-center gap-4 p-[18px] fixed z-50 bg-background w-full border-b border-slate-200">
          <SidebarTrigger />
          <Header />
        </div>
        <div className="mt-16 py-4 w-full">{children}</div>
      </main>
    </SidebarProvider>
  );
}
