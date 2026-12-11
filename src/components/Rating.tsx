export function Rating({ value }: { value: number | null | undefined }) {
  if (value == null) return <span className="text-slate-400">Chưa có đánh giá</span>;
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${value.toFixed(1)} trên 5 sao`}>
      <span className="text-amber-500">★</span>
      <span>{value.toFixed(1)}</span>
    </span>
  );
}
