import React from "react";
import { Button } from "primereact/button";
import { PrimaryButtonOutlinePt, PrimaryButtonPt } from "./PrimaryButton.pt";

interface PrimaryButtonProps {
  label: string;
  outlined: boolean;
  icon?: string;
  iconPosition?: "right" | "left" | "top" | "bottom";
  size?: "sm" | "md" | "lg";
  className?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  action: () => any;
}

export function PrimaryButton({
  label,
  outlined,
  icon,
  iconPosition,
  size = "md",
  className,
  action,
}: PrimaryButtonProps) {
  return (
    <Button
      label={label}
      pt={
        outlined
          ? PrimaryButtonOutlinePt(size, className)
          : PrimaryButtonPt(size, className)
      }
      icon={icon}
      iconPos={iconPosition}
      onClick={action}
    />
  );
}
