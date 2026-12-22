/** Schematic P-QRS-T waveform illustrating the signal-processing pipeline (not recorded data). */
export function EcgWaveform() {
  const beat = (offset: number) =>
    `M ${offset} 40 L ${offset + 18} 40 ` +
    `Q ${offset + 24} 27 ${offset + 30} 40 ` +
    `L ${offset + 44} 40 ` +
    `L ${offset + 49} 48 L ${offset + 54} 40 ` +
    `L ${offset + 59} 8 L ${offset + 65} 64 L ${offset + 70} 40 ` +
    `L ${offset + 86} 40 ` +
    `Q ${offset + 100} 20 ${offset + 114} 40 ` +
    `L ${offset + 134} 40`;

  const path = [0, 140, 280, 420, 560, 700]
    .map((x) => beat(x))
    .join(" ");

  return (
    <svg
      viewBox="0 0 840 72"
      className="h-16 w-full"
      role="img"
      aria-label="Schematic ECG waveform showing repeating P, QRS, and T waves"
      preserveAspectRatio="none"
    >
      <line x1="0" y1="40" x2="840" y2="40" stroke="#20242c" strokeWidth="1" />
      <path d={path} fill="none" stroke="#8aa4ff" strokeWidth="1.6" strokeLinejoin="round" />
      {[0, 140, 280, 420, 560, 700].map((x) => (
        <circle key={x} cx={x + 59} cy="8" r="2.6" fill="#f2f4f8" />
      ))}
    </svg>
  );
}
