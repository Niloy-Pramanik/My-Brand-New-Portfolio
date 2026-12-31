/** Small line drawings of what each major course is about. Static coordinates keep server and client markup identical. */

const frame = 'w-full h-auto';

/** Two classes split by a learned boundary. */
function MachineLearning() {
  const a = [[28, 34], [52, 22], [70, 48], [40, 62], [92, 30], [24, 88], [66, 78], [112, 52], [130, 24]];
  const b = [[150, 118], [176, 96], [204, 120], [226, 78], [190, 60], [246, 108], [262, 62], [120, 128], [220, 40]];
  return (
    <svg viewBox="0 0 280 150" className={frame} aria-hidden="true">
      {a.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="currentColor" />)}
      {b.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="none" stroke="currentColor" strokeWidth="2" />)}
      <path d="M60 146 C 100 96, 128 108, 146 74 S 176 26, 186 4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const PIXELS = [
  '000011222333', '000112233344', '001122334443', '011223344432', '112233444321', '122334443210',
];

/** An image as intensities, with the filter window passing over it. */
function ImageProcessing() {
  return (
    <svg viewBox="0 0 280 150" className={frame} aria-hidden="true">
      {PIXELS.flatMap((row, y) =>
        [...row].map((value, x) => (
          <rect key={`${x}-${y}`} x={4 + x * 23} y={6 + y * 23} width="20" height="20" rx="3" fill="currentColor" opacity={0.1 + Number(value) * 0.2} />
        ))
      )}
      <rect x="117" y="27" width="70" height="70" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

const CLUSTERS = [
  { cx: 62, cy: 56, rx: 48, ry: 40, points: [[42, 44], [62, 34], [80, 54], [50, 70], [70, 74]] },
  { cx: 158, cy: 98, rx: 44, ry: 38, points: [[138, 92], [158, 80], [176, 100], [148, 114], [168, 118]] },
  { cx: 226, cy: 44, rx: 38, ry: 34, points: [[212, 34], [232, 26], [242, 48], [222, 58]] },
];

/** Groups found in unlabelled points. */
function DataMining() {
  return (
    <svg viewBox="0 0 280 150" className={frame} aria-hidden="true">
      {CLUSTERS.map((cluster) => (
        <g key={cluster.cx}>
          <ellipse cx={cluster.cx} cy={cluster.cy} rx={cluster.rx} ry={cluster.ry} fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          {cluster.points.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="currentColor" />)}
        </g>
      ))}
    </svg>
  );
}

export const COURSE_VISUALS: Record<string, React.ReactNode> = {
  ml: <MachineLearning />,
  dip: <ImageProcessing />,
  dm: <DataMining />,
};
