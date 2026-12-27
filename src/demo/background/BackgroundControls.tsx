import React, { useMemo } from "react";
import { Dropdown, Range, Switch, useI18n } from "../../index";
import { backgroundValues, soundBackgrounds, useBackground } from "./context";

// ============================================
// CONTROLS
// ============================================

interface BackgroundControlsProps {
  framed?: boolean;
  className?: string;
}

export const BackgroundControls: React.FC<BackgroundControlsProps> = ({
  framed = true,
  className = "",
}) => {
  const { t } = useI18n();
  const {
    background,
    cursor,
    lightning,
    sound,
    volume,
    opacity,
    density,
    blur,
    update,
  } = useBackground();

  const hasSound = soundBackgrounds.includes(background);

  const backgrounds = useMemo(
    () =>
      backgroundValues.map((value) => ({
        value,
        label: t(`demo.backgrounds.${value}`),
      })),
    [t],
  );

  return (
    <div
      className={`
        ${framed ? "glass p-5" : ""}
        flex flex-wrap items-end justify-center gap-6 hover:z-20 focus-within:z-20
        ${className}
      `}
    >
      <Dropdown
        label={t("demo.controls.background")}
        options={backgrounds}
        value={background}
        onChange={(value) => update({ background: value })}
      />
      <div className="hidden md:block">
        <Switch
          label={t("demo.controls.customCursor")}
          checked={cursor}
          onCheckedChange={(value) => update({ cursor: value })}
          glow
        />
      </div>
      {background === "rain" && (
        <Switch
          label={t("demo.controls.lightning")}
          checked={lightning}
          onCheckedChange={(value) => update({ lightning: value })}
          glow
        />
      )}
      {hasSound && (
        <>
          <Switch
            label={t("demo.controls.sound")}
            checked={sound}
            onCheckedChange={(value) => update({ sound: value })}
            glow
          />
          {sound && (
            <Range
              label={t("demo.controls.volume")}
              value={volume}
              onChange={(value) => update({ volume: value })}
              min={0}
              max={100}
              color="accent"
              fullWidth={false}
              className="w-44"
            />
          )}
        </>
      )}
      {background !== "none" && (
        <>
          <Range
            label={t("demo.controls.opacity")}
            value={opacity}
            onChange={(value) => update({ opacity: value })}
            min={0}
            max={100}
            fullWidth={false}
            className="w-44"
          />
          <Range
            label={t("demo.controls.density")}
            value={density}
            onChange={(value) => update({ density: value })}
            min={0}
            max={100}
            color="secondary"
            fullWidth={false}
            className="w-44"
          />
          <Range
            label={t("demo.controls.blur")}
            value={blur}
            onChange={(value) => update({ blur: value })}
            min={0}
            max={100}
            color="warning"
            fullWidth={false}
            className="w-44"
          />
        </>
      )}
    </div>
  );
};
