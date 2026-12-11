// Ô tìm kiếm dùng form HTML thường (GET /search?q=...), không cần JavaScript.
export function SearchForm({ defaultValue = "", large = false }: { defaultValue?: string; large?: boolean }) {
  return (
    <form action="/search" method="get" role="search" className="flex w-full gap-2">
      <label htmlFor={large ? "q-large" : "q"} className="sr-only">
        Tìm ứng dụng
      </label>
      <input
        id={large ? "q-large" : "q"}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Tìm ứng dụng, trò chơi..."
        className={`w-full rounded-lg border border-slate-300 bg-white px-3 text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 ${large ? "py-3 text-base" : "py-1.5 text-sm"}`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-lg bg-emerald-600 font-medium text-white hover:bg-emerald-700 ${large ? "px-5" : "px-3 text-sm"}`}
      >
        Tìm
      </button>
    </form>
  );
}
