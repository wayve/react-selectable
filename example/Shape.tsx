import { forwardRef, type SVGAttributes } from "react";

export type ShapeType = "circle" | "rect" | "polygon";

interface ShapeProps {
  type: ShapeType;
  color: string;
  selected?: boolean;
}

const SHAPE_SIZE = 60;

export const Shape = forwardRef<SVGGElement, ShapeProps>(
  ({ type, color, selected = false }, ref) => {
    const strokeColor = selected ? "#2196f3" : "#999";
    const strokeWidth = selected ? 3 : 1;
    const fillOpacity = selected ? 0.8 : 0.6;

    const commonProps: SVGAttributes<SVGElement> = {
      fill: color,
      fillOpacity,
      stroke: strokeColor,
      strokeWidth,
      style: { cursor: "pointer", transition: "all 0.2s ease" },
    };

    const renderShape = () => {
      switch (type) {
        case "circle":
          return (
            <circle
              cx={SHAPE_SIZE / 2}
              cy={SHAPE_SIZE / 2}
              r={SHAPE_SIZE / 2 - 4}
              {...commonProps}
            />
          );
        case "rect":
          return (
            <rect
              x={4}
              y={4}
              width={SHAPE_SIZE - 8}
              height={SHAPE_SIZE - 8}
              rx={4}
              {...commonProps}
            />
          );
        case "polygon":
          // Triangle
          const cx = SHAPE_SIZE / 2;
          const cy = SHAPE_SIZE / 2;
          const r = SHAPE_SIZE / 2 - 4;
          const points = [
            `${cx},${cy - r}`,
            `${cx + r * 0.866},${cy + r * 0.5}`,
            `${cx - r * 0.866},${cy + r * 0.5}`,
          ].join(" ");
          return <polygon points={points} {...commonProps} />;
      }
    };

    return (
      <g ref={ref} data-shape={type}>
        {renderShape()}
      </g>
    );
  }
);

Shape.displayName = "Shape";

export default Shape;
