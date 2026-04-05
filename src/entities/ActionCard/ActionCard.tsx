import cn from "classnames";

import styles from "./ActionCard.module.css";
import Button from "../../shared/Button";
import type { FC } from "react";

interface ActionCardProps {
  name: string;
  description: string;
  buttonText: string;
  iconSrc?: string;
}

const ActionCard: FC<ActionCardProps> = ({
  name,
  description,
  buttonText,
  iconSrc,
}) => {
  return (
    <div className={cn(styles.actionCard, "alumni-sans-semibold")}>
      <span className={cn(styles.available, "alumni-sans-regular")}>
        Доступен
      </span>
      <h3>{name}</h3>
      <span className="alumni-sans-regular"> {description}</span>
      <Button
        content={buttonText}
        bgcolor="#FDFDFD"
        color="#1E2025"
        icon={iconSrc}
      />
    </div>
  );
};

export default ActionCard;
