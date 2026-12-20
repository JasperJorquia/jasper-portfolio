/**
 * Minimal outline "Lego" bricks that drift slowly behind every page, plus two
 * soft blue glows. Pure CSS (see `.brick` in globals.css), so it costs no
 * JavaScript and pauses with the motion toggle or the OS reduce-motion setting.
 */

type Brick = {
  /** Position in % of the screen. */
  x: number;
  y: number;
  /** Size in studs (width) and rows (height). */
  w: number;
  h: number;
  /** Starting tilt in degrees. */
  r: number;
  /** Seconds for one sway. */
  d: number;
  /** How far it sways, in px. */
  dx: number;
  dy: number;
  /** Shown on phones too; the rest only appear from tablet width up. */
  mobile?: boolean;
};

const bricks: Brick[] = [
  { x: 6, y: 10, w: 2, h: 1, r: -12, d: 18, dx: 40, dy: -30, mobile: true },
  { x: 22, y: 64, w: 4, h: 1, r: 8, d: 24, dx: -36, dy: -24 },
  { x: 38, y: 18, w: 2, h: 2, r: 18, d: 21, dx: 30, dy: 36 },
  { x: 52, y: 82, w: 1, h: 1, r: -20, d: 16, dx: 24, dy: -40, mobile: true },
  { x: 64, y: 8, w: 3, h: 1, r: -6, d: 26, dx: -44, dy: 28 },
  { x: 78, y: 42, w: 2, h: 1, r: 24, d: 19, dx: 32, dy: -32, mobile: true },
  { x: 90, y: 72, w: 4, h: 2, r: -14, d: 28, dx: -30, dy: -36 },
  { x: 12, y: 40, w: 1, h: 1, r: 30, d: 17, dx: 36, dy: 24 },
  { x: 46, y: 50, w: 3, h: 1, r: -26, d: 23, dx: -28, dy: 38 },
  { x: 70, y: 92, w: 2, h: 2, r: 10, d: 22, dx: 40, dy: -26 },
  { x: 84, y: 16, w: 1, h: 1, r: -8, d: 15, dx: -26, dy: 34, mobile: true },
  { x: 30, y: 90, w: 2, h: 1, r: 16, d: 20, dx: 34, dy: -30, mobile: true },
  { x: 58, y: 34, w: 1, h: 1, r: 4, d: 18, dx: -38, dy: -22 },
  { x: 96, y: 30, w: 2, h: 1, r: -18, d: 25, dx: -32, dy: 30 },
];

export function BrickBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <span className="brick-glow brick-glow-a" />
      <span className="brick-glow brick-glow-b" />
      {bricks.map((b, i) => (
        <span
          key={i}
          className={`brick ${b.mobile ? "" : "hidden md:block"}`}
          style={
            {
              left: `${b.x}%`,
              top: `${b.y}%`,
              "--w": b.w,
              "--h": b.h,
              "--r": `${b.r}deg`,
              "--d": `${b.d}s`,
              "--dl": `${-i * 1.7}s`,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
            } as React.CSSProperties
          }
        >
          {Array.from({ length: b.w }, (_, s) => (
            <i key={s} style={{ "--s": s } as React.CSSProperties} />
          ))}
        </span>
      ))}
    </div>
  );
}
