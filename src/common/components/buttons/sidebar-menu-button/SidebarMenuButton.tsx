import type { Link } from "@/common/models/link.model";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";
import { useState } from "react";
import { SidebarMenuButtonPt, SidebarMenuPt } from "./SidebarMenuButton.pt";

interface SidebarMenuButtonProps {
  links: Link[];
}

export const SidebarMenuButton: React.FC<SidebarMenuButtonProps> = ({
  links,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Sidebar
        visible={visible}
        onHide={() => setVisible(false)}
        pt={SidebarMenuPt()}
      >
        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mb-6 px-3">
          Menu
        </h2>

        <div className="flex flex-col gap-2 w-full">
          {links.map((link, index) => (
            <Button
              key={index}
              label={link.text}
              link
              onClick={() => {
                console.log("Change page to:", link.path);
                setVisible(false);
              }}
              className="!justify-start !text-neutral-700 dark:!text-neutral-300 hover:!bg-neutral-100 dark:hover:!bg-neutral-800 !w-full !px-3 !py-2.5 !rounded-md"
            />
          ))}
        </div>
      </Sidebar>

      <div className="block md:hidden">
        <Button
          icon="pi pi-bars"
          onClick={() => setVisible(true)}
          pt={SidebarMenuButtonPt()}
        />
      </div>
    </>
  );
};
