// Icon của app. Nếu chưa có ảnh thì hiện chữ cái đầu trên nền màu.
const COLORS = ["bg-emerald-500", "bg-sky-500", "bg-violet-500", "bg-amber-500", "bg-rose-500", "bg-teal-500"];

export function AppIcon({ name, src, size = 64 }: { name: string; src?: string | null; size?: number }) {
  const style = { width: size, height: size };
  if (src) {
    return (
      <img
        src={src}
        alt={`Biểu tượng ${name}`}
        width={size}
        height={size}
        loading="lazy"
        className="shrink-0 rounded-2xl bg-slate-100 object-cover"
        style={style}
      />
    );
  }
  const color = COLORS[name.charCodeAt(0) % COLORS.length];
  return (
    <div
      aria-hidden
      className={`${color} flex shrink-0 items-center justify-center rounded-2xl font-bold text-white`}
      style={{ ...style, fontSize: size * 0.42 }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
