import { Footer } from "@/core/footer/components/Footer";
import { Header } from "@/core/header/components/Header/Header";
import { Outlet } from "react-router";

interface MainLayoutProps {
  authenticated: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ authenticated }) => {
  return (
    <>
      <Header authenticated={authenticated} />
      <Outlet />
      <Footer />
    </>
  );
};
