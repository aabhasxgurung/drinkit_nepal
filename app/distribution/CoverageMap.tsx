"use client";

import { motion } from "framer-motion";
import { NEPAL_PATH, NEPAL_VIEWBOX } from "./nepalOutline";

// Coordinates are in the NEPAL_VIEWBOX space (projected from lat/long).
const HUB = { x: 640.8, y: 384.5 };

// Valley towns sit right next to the hub: dots only, no routes or labels.
const VALLEY = [
  { name: "Lalitpur", x: 640.2, y: 391.6 },
  { name: "Bhaktapur", x: 653.3, y: 390.7 },
  { name: "Banepa", x: 664.1, y: 396.2 },
];

type Anchor = "start" | "middle" | "end";

const DESTINATIONS: {
  name: string;
  x: number;
  y: number;
  label: { dx: number; dy: number; anchor: Anchor };
}[] = [
  { name: "Pokhara", x: 483.3, y: 318.7, label: { dx: 0, dy: -16, anchor: "middle" } },
  { name: "Butwal", x: 420.0, y: 386.7, label: { dx: -14, dy: 0, anchor: "end" } },
  { name: "Bhairahawa", x: 420.2, y: 412.9, label: { dx: -14, dy: 10, anchor: "end" } },
  { name: "Hetauda", x: 606.5, y: 423.2, label: { dx: 14, dy: 12, anchor: "start" } },
  { name: "Birgunj", x: 588.2, y: 479.0, label: { dx: -14, dy: 5, anchor: "end" } },
  { name: "Janakpur", x: 711.8, y: 516.6, label: { dx: 0, dy: 28, anchor: "middle" } },
  { name: "Dharan", x: 871.6, y: 505.4, label: { dx: 0, dy: -16, anchor: "middle" } },
  { name: "Itahari", x: 870.5, y: 525.4, label: { dx: -14, dy: 5, anchor: "end" } },
  { name: "Biratnagar", x: 870.2, y: 553.5, label: { dx: 14, dy: 8, anchor: "start" } },
  { name: "Birtamod", x: 954.6, y: 528.0, label: { dx: 0, dy: -16, anchor: "middle" } },
];

// Gentle arc from the hub: control point pushed sideways off the midpoint.
function arcPath(x: number, y: number, bend: number) {
  const mx = (HUB.x + x) / 2;
  const my = (HUB.y + y) / 2;
  const dx = x - HUB.x;
  const dy = y - HUB.y;
  // Perpendicular offset, flipped so arcs bow upward (toward the hills).
  const sign = dx >= 0 ? -1 : 1;
  const cx = mx + sign * dy * bend;
  const cy = my - sign * dx * bend;
  return `M ${HUB.x} ${HUB.y} Q ${cx} ${cy} ${x} ${y}`;
}

const ACCENT = "#B8324F";

export default function CoverageMap() {
  return (
    <svg
      viewBox={`0 0 ${NEPAL_VIEWBOX.width} ${NEPAL_VIEWBOX.height}`}
      className="w-full h-auto max-w-[1040px] mx-auto block"
      role="img"
      aria-label="Map of Nepal showing Drink It distribution routes from Kathmandu"
    >
      <defs>
        <pattern id="nepal-dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill="#FAF8F5" fillOpacity="0.16" />
        </pattern>
      </defs>

      {/* Country */}
      <path d={NEPAL_PATH} fill="#FAF8F5" fillOpacity="0.035" />
      <path d={NEPAL_PATH} fill="url(#nepal-dots)" />
      <path
        d={NEPAL_PATH}
        fill="none"
        stroke="#FAF8F5"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Routes */}
      {DESTINATIONS.map((d, i) => (
        <motion.path
          key={`route-${d.name}`}
          d={arcPath(d.x, d.y, 0.1 + (i % 3) * 0.07)}
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      {/* Destinations */}
      {DESTINATIONS.map((d, i) => (
        <motion.g
          key={`dest-${d.name}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 1.1 + i * 0.08 }}
        >
          <circle cx={d.x} cy={d.y} r="9" fill="#69B578" fillOpacity="0.18" />
          <circle cx={d.x} cy={d.y} r="4" fill="#69B578" />
          <text
            x={d.x + d.label.dx}
            y={d.y + d.label.dy}
            textAnchor={d.label.anchor}
            className="hidden sm:inline font-mono uppercase"
            fill="#FAF8F5"
            fillOpacity="0.8"
            fontSize="13"
            letterSpacing="1.5"
          >
            {d.name}
          </text>
        </motion.g>
      ))}

      {/* Valley towns */}
      {VALLEY.map((v) => (
        <circle key={v.name} cx={v.x} cy={v.y} r="3" fill="#69B578" />
      ))}

      {/* Hub */}
      <g>
        <motion.circle
          cx={HUB.x}
          cy={HUB.y}
          r="10"
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.5"
          animate={{ r: [10, 26], opacity: [0.8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        />
        <circle cx={HUB.x} cy={HUB.y} r="7" fill={ACCENT} />
        <circle cx={HUB.x} cy={HUB.y} r="2.5" fill="#FAF8F5" />
        <text
          x={HUB.x}
          y={HUB.y - 22}
          textAnchor="middle"
          className="hidden sm:inline font-mono uppercase"
          fill="#FAF8F5"
          fontSize="14"
          fontWeight="600"
          letterSpacing="2"
        >
          Kathmandu Valley
        </text>
      </g>
    </svg>
  );
}
