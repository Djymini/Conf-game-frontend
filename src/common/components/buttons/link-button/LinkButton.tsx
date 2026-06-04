import { Button } from "primereact/button";
import { LinkButtonPt } from "./LinkButton.pt";
import { useNavigate } from "react-router";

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
  const navigate = useNavigate();
  return (
    <Button
      className={className}
      label={label}
      link
      pt={LinkButtonPt(size)}
      onClick={() => navigate(link)}
    />
  );
};
