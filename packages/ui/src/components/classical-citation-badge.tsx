import * as React from "react";
import { BookOpen, Scroll, ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import { cn } from "@ayursetu/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

export interface ClassicalCitation {
  treatise: string;
  sectionOrChapter?: string;
  verse?: string;
  sanskritShloka?: string;
  iastTransliteration?: string;
  englishMeaning?: string;
  rogadhikara?: string;
  formulationName?: string;
}

export interface ClassicalCitationBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  citation: ClassicalCitation;
  variant?: "badge" | "card";
  showModal?: boolean;
}

export const ClassicalCitationBadge = React.forwardRef<
  HTMLDivElement,
  ClassicalCitationBadgeProps
>(
  (
    {
      citation,
      variant = "badge",
      showModal = true,
      className,
      ...props
    },
    ref,
  ) => {
    const [copied, setCopied] = React.useState(false);
    const [isExpanded, setIsExpanded] = React.useState(false);

    const handleCopy = (e: React.MouseEvent) => {
      e.stopPropagation();
      const text = [
        citation.formulationName ? `Formulation: ${citation.formulationName}` : "",
        `Source: ${citation.treatise} ${citation.sectionOrChapter || ""} : ${citation.verse || ""}`,
        citation.sanskritShloka ? `Shloka: ${citation.sanskritShloka}` : "",
        citation.englishMeaning ? `Indications: ${citation.englishMeaning}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    // 1. Compact Badge Variant (with interactive citation dialog)
    if (variant === "badge") {
      const badgeTrigger = (
        <div
          role="button"
          tabIndex={0}
          ref={ref}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border border-[#d4b882] bg-[#f6ecd9] px-2.5 py-0.5 text-xs font-semibold text-[#8b5a09] hover:bg-[#eee2c9] transition-colors cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-[#8b5a09]",
            className,
          )}
          {...props}
        >
          <BookOpen className="h-3.5 w-3.5 text-[#8b5a09] shrink-0" />
          <span className="font-['Lora',Georgia,serif] italic tracking-tight">
            {citation.treatise}
          </span>
          {citation.verse && (
            <span className="font-mono text-[10px] opacity-75 font-bold">
              • {citation.verse}
            </span>
          )}
        </div>
      );

      if (!showModal) {
        return badgeTrigger;
      }

      return (
        <Dialog>
          <DialogTrigger asChild>{badgeTrigger}</DialogTrigger>

          <DialogContent className="max-w-lg bg-[#faf6ef] border-[#d4b882]">
            <DialogHeader>
              <div className="flex items-center justify-between pr-6">
                <div className="flex items-center gap-2 text-[#8b5a09]">
                  <Scroll className="h-5 w-5 text-[#8b5a09]" />
                  <DialogTitle className="font-['Lora',Georgia,serif] text-lg text-[#0d3d29]">
                    Classical Samhita Reference
                  </DialogTitle>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[11px] font-medium text-[#5a6a60] hover:text-[#0d3d29] px-2 py-1 rounded-[4px] border border-[#e2e9df] bg-white transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#297148]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Citation</span>
                    </>
                  )}
                </button>
              </div>

              <DialogDescription className="text-xs text-[#5a6a60]">
                Authoritative Classical Ayurvedic Textual Concordance (AFI / D&amp;C First Schedule)
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3.5 text-xs">
              <div className="p-3 bg-white border border-[#e2e9df] rounded-[8px] space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <span className="text-[#5a6a60] text-[11px]">Primary Treatise:</span>
                  <span className="font-['Lora',Georgia,serif] font-bold text-sm text-[#0d3d29]">
                    {citation.treatise}
                  </span>
                </div>
                {citation.sectionOrChapter && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-[#5a6a60] text-[11px]">Section / Sthāna:</span>
                    <span className="font-semibold text-[#0f2a1e]">{citation.sectionOrChapter}</span>
                  </div>
                )}
                {citation.verse && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-[#5a6a60] text-[11px]">Shloka / Verse:</span>
                    <span className="font-mono font-bold text-[#8b5a09]">{citation.verse}</span>
                  </div>
                )}
                {citation.rogadhikara && (
                  <div className="flex justify-between items-baseline">
                    <span className="text-[#5a6a60] text-[11px]">Rogādhikāra (Indication):</span>
                    <span className="font-semibold text-[#14532d]">{citation.rogadhikara}</span>
                  </div>
                )}
              </div>

              {citation.sanskritShloka && (
                <div className="p-3 bg-[#eef5e7] border border-[#dae8c3] rounded-[8px]">
                  <p className="text-[10.5px] uppercase font-bold tracking-wider text-[#183d24] mb-1">
                    Original Sanskrit Shloka (Devanāgarī):
                  </p>
                  <p className="font-['Noto_Serif_Devanagari','Lora',serif] text-sm leading-relaxed text-[#0d3d29]">
                    {citation.sanskritShloka}
                  </p>
                </div>
              )}

              {citation.iastTransliteration && (
                <div className="p-2.5 bg-white border border-[#e2e9df] rounded-[6px]">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-[#5a6a60] mb-0.5">
                    IAST Transliteration:
                  </p>
                  <p className="font-['Lora',Georgia,serif] italic text-xs leading-relaxed text-[#0f2a1e]">
                    {citation.iastTransliteration}
                  </p>
                </div>
              )}

              {citation.englishMeaning && (
                <div>
                  <p className="font-semibold text-[#0d3d29] mb-1">
                    Classical Indications &amp; Therapeutic Action:
                  </p>
                  <p className="text-xs text-[#5a6a60] leading-relaxed bg-white p-2.5 rounded-[6px] border border-[#e2e9df]">
                    {citation.englishMeaning}
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      );
    }

    // 2. Expandable Card Variant (for product details, monograph views)
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[10px] border border-[#d4b882] bg-[#faf6ef] p-4 text-[#0f2a1e] shadow-xs transition-all",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Scroll className="h-5 w-5 text-[#8b5a09] shrink-0 mt-0.5" />
            <div>
              <p className="font-['Lora',Georgia,serif] font-bold text-sm text-[#0d3d29]">
                {citation.treatise}
                {citation.sectionOrChapter ? ` – ${citation.sectionOrChapter}` : ""}
              </p>
              <p className="text-xs text-[#5a6a60] mt-0.5">
                Verse: <span className="font-mono font-semibold">{citation.verse || "Classical Formula"}</span>
                {citation.rogadhikara && ` • Context: ${citation.rogadhikara}`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 text-xs font-semibold text-[#8b5a09] hover:text-[#704806] shrink-0 p-1"
          >
            <span>{isExpanded ? "Hide Shloka" : "View Shloka"}</span>
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-[#e2e9df] space-y-2 text-xs animate-in fade-in-50">
            {citation.sanskritShloka && (
              <p className="font-['Noto_Serif_Devanagari','Lora',serif] text-sm text-[#0d3d29] leading-relaxed bg-white p-2.5 rounded-[6px] border border-[#e2e9df]">
                {citation.sanskritShloka}
              </p>
            )}
            {citation.englishMeaning && (
              <p className="text-xs text-[#5a6a60] leading-relaxed">
                <strong>Therapeutic Indications:</strong> {citation.englishMeaning}
              </p>
            )}
          </div>
        )}
      </div>
    );
  },
);
ClassicalCitationBadge.displayName = "ClassicalCitationBadge";
