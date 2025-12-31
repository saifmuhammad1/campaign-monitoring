import { AppSidebar, data } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

import { Outlet, useLocation } from "react-router-dom";

const Home = () => {
  const location = useLocation();
  return (
    <>
      <AppSidebar />

      <SidebarInset>
        <header className="flex h-16 shrink-0  justify-startitems-center gap-2 px-4 ">
          <SidebarTrigger className="-ml-1" />

          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                {
                  data.navMain
                    .flatMap((section) => section.items)
                    .find((item) => item.url === location.pathname)?.title
                }
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <main className="flex-1 bg-muted/40">
          <Outlet />
        </main>
      </SidebarInset>
    </>
  );
};

export default Home;
