import { useState } from "react";
import { useLanguage } from "../i18n/context";
import {
  MASCOT,
  MASCOT_DIMENSIONS,
  type MascotPose,
  type MascotState,
} from "../utils/mascot";

function MascotImage({
  pose,
  priority,
  sizes,
}: {
  pose: MascotPose;
  priority: boolean;
  sizes: string;
}) {
  const [source, setSource] = useState<"webp" | "png" | "none">("webp");
  const [width, height] = MASCOT_DIMENSIONS[pose];
  return (
    <span className="mascot-art" aria-hidden="true">
      {source !== "none" && (
        <picture>
          {source === "webp" && (
            <source
              type="image/webp"
              srcSet={`/mascot/${pose}-640.webp 640w, /mascot/${pose}.webp ${width}w`}
              sizes={sizes}
            />
          )}
          <img
            src={`/mascot/${pose}.png`}
            alt=""
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onError={() =>
              setSource((value) => (value === "webp" ? "png" : "none"))
            }
          />
        </picture>
      )}
    </span>
  );
}
export function SherpawMascot({
  state,
  variant = "empty",
  dialogue = true,
  priority = false,
}: {
  state: MascotState;
  variant?: "hero" | "empty" | "compact";
  dialogue?: boolean;
  priority?: boolean;
}) {
  const { t } = useLanguage();
  const character = MASCOT[state];
  const sizes =
    variant === "hero"
      ? "(max-width: 360px) 113px, (max-width: 600px) 132px, (max-width: 1150px) 192px, 216px"
      : variant === "compact"
        ? "(max-width: 360px) 78px, (max-width: 600px) 91px, (max-width: 900px) 86px, 98px"
        : "(max-width: 360px) 125px, (max-width: 600px) 165px, (max-width: 900px) 175px, 220px";
  return (
    <div
      className={`sherpaw sherpaw-${variant}`}
      data-state={state}
      data-pose={character.pose}
    >
      <MascotImage
        key={character.pose}
        pose={character.pose}
        priority={priority}
        sizes={sizes}
      />
      {dialogue && (
        <div className="mascot-speech">
          <p>{t(`mascot.${state}`)}</p>
        </div>
      )}
    </div>
  );
}
