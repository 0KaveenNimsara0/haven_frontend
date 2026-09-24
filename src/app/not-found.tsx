import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-28 text-center space-y-8">
      <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
        404 &bull; Sanctuary Not Located
      </span>

      <h1 className="font-serif-display text-4xl sm:text-6xl text-[#252923] font-normal">
        A quiet detour off the beaten path.
      </h1>

      <p className="text-sm sm:text-base text-[#252923]/70 font-light max-w-lg mx-auto leading-relaxed">
        The retreat or page you are seeking does not exist or may have been moved. Let us guide you back to our curated collection.
      </p>

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/stays"
          className="bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors inline-flex items-center"
        >
          Explore All Stays
        </Link>
        <Link
          href="/"
          className="border border-[#354237] text-[#252923] hover:bg-[#E8DECE]/40 px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors inline-flex items-center"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-2" /> Return to Haven
        </Link>
      </div>
    </div>
  );
}
