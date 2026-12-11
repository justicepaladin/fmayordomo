// Bandera argentina en SVG (los emojis de banderas no se ven en Windows).
// Proporción oficial 9:14, con un Sol de Mayo simplificado de 32 rayos.

const CENTER_X = 14;
const CENTER_Y = 9;
const RAY_COUNT = 32;

const point = (radius, angle) =>
  `${(CENTER_X + radius * Math.cos(angle)).toFixed(3)},${(CENTER_Y + radius * Math.sin(angle)).toFixed(3)}`;

const RAYS = Array.from({ length: RAY_COUNT }, (_, i) => {
  const angle = (i / RAY_COUNT) * 2 * Math.PI - Math.PI / 2;
  const outer = i % 2 === 0 ? 2.75 : 2.3;
  const spread = (Math.PI / RAY_COUNT) * 0.9;
  return [point(1.25, angle - spread), point(outer, angle), point(1.25, angle + spread)].join(' ');
});

function ArgentinaFlag({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 28 18"
      role="img"
      aria-label="Bandera de Argentina"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="28" height="18" fill="#74acdf" />
      <rect y="6" width="28" height="6" fill="#ffffff" />
      <g fill="#f6b40e">
        {RAYS.map((points) => (
          <polygon key={points} points={points} />
        ))}
        <circle cx={CENTER_X} cy={CENTER_Y} r="1.3" stroke="#85340a" strokeWidth="0.12" />
      </g>
    </svg>
  );
}

export default ArgentinaFlag;
