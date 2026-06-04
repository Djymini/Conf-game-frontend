import { Button } from "primereact/button";
import { LinkButtonPt } from "./LinkButton.pt";

interface LinkButtonProps {
  label: string;
  link: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LinkButton: React.FC<LinkButtonProps> = ({
  label,
  link,
  size = "md",
  className,
}) => {
  return (
    <Button
      className={className}
      label={label}
      link
      pt={LinkButtonPt(size)}
      onClick={() => console.log(link)}
    />
  );
};
