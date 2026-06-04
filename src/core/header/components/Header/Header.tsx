import type { Link } from "@/common/models/link.model";
import styles from "./Header.module.css";
import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import { AuthMenuButton } from "@/common/components/buttons/auth-menu-button/AuthMenuButton";
//import { useState } from "react";
import { SidebarMenuButton } from "@/common/components/buttons/sidebar-menu-button/SidebarMenuButton";
import { LinkButton } from "@/common/components/buttons/link-button/LinkButton";
import { LogoAlt } from "@/common/components/logo/logo-alt/LogoAlt";
import { useNavigate } from "react-router";

interface HeaderProps {
  authenticated: boolean;
}

export const Header: React.FC<HeaderProps> = ({ authenticated }) => {
  //const [visible, setVisible] = useState(false);
  const navigate = useNavigate();

  const links: Link[] = [
    { text: "Accueil", path: "/" },
    { text: "Conferences", path: "/conferences" },
    { text: "Nous Contacter", path: "/contact" },
  ];

  const linksSidebar: Link[] = [
    { text: "Accueil", path: "/" },
    { text: "Conferences", path: "/conferences" },
    { text: "Nous Contacter", path: "/contact" },
    { text: "S'inscrire", path: "/contact" },
    { text: "Connexion", path: "/contact" },
  ];

  return (
    <header className={styles["header"]}>
      <div className={styles["start-header"]}>
        <LogoAlt />
        {links.map((link) => (
          <LinkButton
            key={link.path}
            className="!hidden md:!block"
            label={link.text}
            link={link.path}
          />
        ))}
        <SidebarMenuButton links={linksSidebar} />
      </div>

      <div className={styles["end-header"]}>
        {authenticated ? (
          <AuthMenuButton user={{ username: "test", email: "test" }} />
        ) : (
          <>
            <PrimaryButton
              className="!hidden md:!block"
              label="S'inscrire"
              outlined={true}
              icon="pi pi-sign-in"
              iconPosition="left"
              action={() => navigate("/register")}
            />
            <PrimaryButton
              className="!hidden md:!block"
              label="Connexion"
              outlined={false}
              icon="pi pi-user"
              iconPosition="left"
              action={() => navigate("/login")}
            />
          </>
        )}
      </div>
    </header>
  );
};
