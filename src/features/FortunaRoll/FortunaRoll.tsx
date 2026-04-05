import { motion, useAnimation } from "framer-motion";
import { useEffect, useMemo, useState, type FC } from "react";
import GiftCard from "../../entities/GiftCard";
import { fortunaItems } from "../../constants/fortunaItems";
import { ITEM_WIDTH } from "../../constants/fortunaItemInfo";
import Button from "../../shared/Button";
import { MEDIA_DESKTOP } from "../../constants/windowSizes";

import styles from "./FortunaRoll.module.css";
import type { FortunaItem } from "../../types/fortunaItemsType";
import { useWindowSize } from "../../hooks/useWindowSize";

interface FortunaRollProps {
  winnerIndexState: number | null;
  handleSetWinnerIndex: (index: number | null) => void;
  handleSetWin: (isWinedGift: boolean) => void;
  handleSetWinnerGift: (gift: FortunaItem) => void;
}

const FortunaRoll: FC<FortunaRollProps> = ({
  winnerIndexState,
  handleSetWinnerIndex,
  handleSetWin,
  handleSetWinnerGift,
}) => {
  const controls = useAnimation();
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  const { width } = useWindowSize();
  const isDesktop = width >= MEDIA_DESKTOP;

  const extendedGifts = useMemo(() => Array(20).fill(fortunaItems).flat(), []);

  useEffect(() => {
    handleSetWinnerGift(extendedGifts[winnerIndexState as number]);
  }, [extendedGifts, handleSetWinnerGift, winnerIndexState]);

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);

    controls.set({ x: 0 });

    const winnerIndex = Math.floor(Math.random() * fortunaItems.length);

    const spins = 5;

    const containerWidth = isDesktop ? 600 : 360;
    const centerOffset = containerWidth / 2 - ITEM_WIDTH / 2;

    const finalIndex = spins * fortunaItems.length + winnerIndex;

    const target = finalIndex * ITEM_WIDTH - centerOffset;

    handleSetWinnerIndex(null);

    await controls.start({
      x: -target * 0.7,
      transition: {
        duration: 1.2,
        ease: "linear",
      },
    });

    await controls.start({
      x: -target,
      transition: {
        duration: 1.6,
        ease: [0.17, 0.67, 0.83, 0.67],
      },
    });

    handleSetWinnerIndex(finalIndex);
    setIsSpinning(false);

    handleSetWin(true);
  };

  return (
    <div className={styles.fortunaRollWrapper}>
      <div className={styles.rollContainer}>
        <div className={styles.pointer} />

        <div className={styles.fortunaRoll}>
          <motion.div animate={controls} className={styles.row}>
            {extendedGifts.map((gift, index) => {
              const isWinner = index === winnerIndexState;

              return (
                <GiftCard
                  key={`${gift.id}-${index}`}
                  {...gift}
                  isActive={isWinner}
                />
              );
            })}
          </motion.div>
        </div>
      </div>

      <Button
        content="Испытать удачу"
        bgcolor="#FF0633"
        color="#FDFDFD"
        icon="/pngs/giftIcon.png"
        font="alumni-sans-semibold"
        onClick={spin}
      />
    </div>
  );
};

export default FortunaRoll;
