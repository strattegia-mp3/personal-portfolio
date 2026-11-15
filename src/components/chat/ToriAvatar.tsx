import { memo } from "react";
import styles from "./ChatWidget.module.scss";

type ToriAvatarSize = "small" | "header" | "large";

interface ToriAvatarProps {
  size?: ToriAvatarSize;
  animated?: boolean;
}

/** The single visual representation of Tori used by the launcher and chat. */
export const ToriAvatar = memo(function ToriAvatar({
  size = "small",
  animated = true,
}: ToriAvatarProps) {
  const sizeClass =
    size === "large"
      ? styles.avatarLarge
      : size === "header"
        ? styles.avatarHeader
        : styles.avatarSmall;

  return (
    <div className={`${styles.dogAvatarContainer} ${sizeClass}`} aria-hidden>
      <span className={animated ? styles.floatingDog : styles.staticDog}>
        🐶
      </span>
    </div>
  );
});
