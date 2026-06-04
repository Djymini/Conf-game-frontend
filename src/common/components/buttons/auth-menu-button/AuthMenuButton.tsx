import type { User } from "@/common/models/user.model";
import { Avatar } from "primereact/avatar";
import { Menu } from "primereact/menu";
import { useRef } from "react";
import { AuthMenuButtonPt, AuthMenuPt } from "./AuthMenuButton.pt";

interface AuthMenuButtonProps {
  user: User;
}

export const AuthMenuButton: React.FC<AuthMenuButtonProps> = ({ user }) => {
  const menuRight = useRef<Menu>(null);

  const items = [
    {
      label: "Tableau de bord",
      icon: "pi pi-sliders-h",
    },
    {
      label: "Paramètres",
      icon: "pi pi-cog",
    },
    {
      label: "Deconnexion",
      icon: "pi pi-sign-out",
    },
  ];

  return (
    <>
      <Menu
        model={items}
        popup
        ref={menuRight}
        id="popup_menu_right"
        popupAlignment="right"
        pt={AuthMenuPt()}
      />
      <Avatar
        label={user.username.charAt(0).toUpperCase()}
        pt={AuthMenuButtonPt()}
        onClick={(event) => menuRight.current?.toggle(event)}
        aria-controls="popup_menu_right"
        aria-haspopup
        className="cursor-pointer"
      />
    </>
  );
};
