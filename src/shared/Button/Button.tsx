import type { FC } from "react";
import cn from "classnames";

import styles from "./Button.module.css";

interface ButtonProps {
  content: string;
  color: string;
  bgcolor: string;
  borderColor?: string;
  icon?: string;
  font?: string;
  onClick?: () => void;
}

const Button: FC<ButtonProps> = ({
  content,
  color = "#1E2025",
  bgcolor = "#FDFDFD",
  borderColor,
  icon,
  font = "alumni-sans-regular",
  onClick,
}) => {
  return (
    <button
      className={cn(styles.button, font)}
      style={
        {
          "--bgcolor": bgcolor,
          "--color": color,
          "--border-color": borderColor || "#1e2025",
        } as React.CSSProperties
      }
      onClick={onClick}
    >
      {content}
      {icon && <img src={icon} alt="icon" />}
    </button>
  );
};

export default Button;
