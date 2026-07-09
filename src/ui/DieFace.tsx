import type { DieValue } from "../core/types";

type DieFaceProps = {
  value: DieValue;
};

const PIP_CLASSES: Record<DieValue, string[]> = {
  1: ["center"],
  2: ["topLeft", "bottomRight"],
  3: ["topLeft", "center", "bottomRight"],
  4: ["topLeft", "topRight", "bottomLeft", "bottomRight"],
  5: ["topLeft", "topRight", "center", "bottomLeft", "bottomRight"],
  6: ["topLeft", "topRight", "middleLeft", "middleRight", "bottomLeft", "bottomRight"],
};

export function DieFace({ value }: DieFaceProps) {
  return (
    <span className="dieFace" aria-label={`Die value ${value}`}>
      {PIP_CLASSES[value].map((pipClass) => (
        <span key={pipClass} className={`pip ${pipClass}`} />
      ))}
    </span>
  );
}