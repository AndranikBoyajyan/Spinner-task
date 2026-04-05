import cn from "classnames";

import styles from "./GiftCard.module.css";
import type { FC } from "react";

interface GiftCardProps {
  header: string;
  giftName: string;
  imgSrc: string;
  isActive: boolean;
}

const GiftCard: FC<GiftCardProps> = ({
  header,
  giftName,
  imgSrc,
  isActive,
}) => {
  return (
    <div className={cn(styles.giftCard, isActive && styles.activeCard)}>
      {isActive && <div className={styles.winEffect} />}
      <span className={cn(styles.header, "alumni-sans-semibold")}>
        {header}
      </span>
      <img src={imgSrc} alt="gift" />
      <span className={cn(styles.giftName, "alumni-sans-regular")}>
        {giftName}
      </span>
    </div>
  );
};

export default GiftCard;
