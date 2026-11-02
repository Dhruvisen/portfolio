import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#07070B] flex items-center justify-center p-6 relative overflow-hidden text-center">
      {/* Background Soft Blue Radial Glow */}
      <div 
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full pointer-events-none opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #1F3BFF 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-md mx-auto space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border border-primary/25 text-primary mb-2">
          <Sparkles size={22} className="animate-pulse" />
        </div>

        {/* Large 404 in blue */}
        <h1 className="text-[clamp(80px,12vw,140px)] font-heading font-bold text-primary tracking-tighter leading-none select-none">
          404
        </h1>

        {/* Light-weight text "This page wandered off" */}
        <p className="text-xl sm:text-2xl font-light text-white tracking-tight">
          This page wandered off
        </p>

        <p className="text-text-muted text-xs sm:text-sm leading-relaxed max-w-xs mx-auto">
          The page or model checkpoint you are looking for does not exist or has been moved.
        </p>

        {/* Gradient button back to Home */}
        <div className="pt-2">
          <Link href="/" className="btn-gradient inline-flex items-center gap-2">
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

