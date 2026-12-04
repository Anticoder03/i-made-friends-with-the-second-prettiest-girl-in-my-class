export default function LoadingScreen({ label = 'Opening the reading room' }) {
  return (
    <div className="grid min-h-[100svh] place-items-center bg-midnight px-6 text-cream">
      <div className="flex flex-col items-center">
        <div className="relative grid h-16 w-16 place-items-center rounded-full border border-cream/20">
          <span className="font-display text-lg">MU</span>
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse rounded-full bg-umi shadow-[0_0_16px_rgba(217,143,155,0.9)]" />
        </div>
        <p className="mt-6 font-display text-xl">Midnight with Umi</p>
        <div className="mt-5 h-px w-40 overflow-hidden bg-cream/10">
          <div className="h-full w-1/2 animate-[shimmer_1.6s_linear_infinite] bg-gradient-to-r from-transparent via-umi to-transparent" />
        </div>
        <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.28em] text-cream/35">{label}</p>
      </div>
    </div>
  )
}
