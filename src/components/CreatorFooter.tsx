interface CreatorFooterProps {
  compact?: boolean;
}

export function CreatorFooter({ compact = false }: CreatorFooterProps) {
  return (
    <footer
      className={`w-full text-center ${
        compact ? 'py-3 px-4 text-xs sm:text-sm' : 'py-4 px-4 text-sm'
      }`}
    >
      <div className="inline-flex flex-col items-center gap-0.5 leading-relaxed bg-white/75 backdrop-blur-sm border border-white/80 rounded-2xl px-5 py-2.5 shadow-xs">
        <p className="font-bold text-slate-800">إعداد: سليمان المحمودي</p>
        <p className="font-latin text-slate-600" dir="ltr">
          Prepared by: Sulaiman Al-Mahmoudi
        </p>
        <p className="font-latin text-indigo-700 font-semibold" dir="ltr">
          📧 Suliman306@yahoo.com
        </p>
      </div>
    </footer>
  );
}
