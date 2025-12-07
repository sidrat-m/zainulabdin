"use client"

import { Button } from "@/components/ui/button"
import { useLanguageAndData } from "@/hooks/useLanguageAndData";
import { ArrowRight, Users, CheckCircle2 } from "lucide-react"
import Link from "next/link"

const iconMap = {
  Users,
  CheckCircle2
}

export default function ManifestoSection() {
  const { t, data } = useLanguageAndData();
  const candidateData = data;

  // Slice the manifesto items array to only show the first 3 items
  const manifestoItems = candidateData.manifesto.items.slice(0, 3);

  return (
    <section id="manifesto" className="py-20 sm:py-16 lg:py-24 text-white relative overflow-hidden bg-gradient-to-b from-stone-100/80 to-lime-950/20">
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}
      />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
    <div className="flex flex-col lg:flex-row justify-between lg:items-start items-start mb-6 sm:mb-8 lg:mb-10 gap-4 sm:gap-6">
      <div className="max-w-2xl w-full">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-lime-950 text-shadow-lg mb-2 sm:mb-3 lg:mb-4">
          {candidateData.manifesto.title}
        </h2>
        <p className="text-base sm:text-lg text-teal-800 leading-relaxed opacity-95">
          {candidateData.manifesto.description}
        </p>
      </div>

      <Button variant="link" className="text-lime-950 text-base sm:text-lg p-0 h-auto group hover:no-underline whitespace-nowrap hover:underline">
        <Link href="/manifesto" className="inline-flex items-center">
          View Full Policy
          <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </Button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 sm:mb-8 lg:mb-10">
      {manifestoItems.map((item, i) => {
        const Icon = iconMap[item.icon as keyof typeof iconMap] || CheckCircle2

        return (
          <article
            key={i}
            className="bg-teal-800/85 backdrop-blur-sm border border-teal-800 rounded-xl shadow-lg overflow-hidden
                       p-6 sm:p-6 lg:p-8 flex flex-col justify-between min-h-[200px] sm:min-h-[100px] md:min-h-[340px] transition"
          >
            {/* Top: icon + title (in normal flow, centered) */}
            <div className="flex flex-col items-center text-center">
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 bg-teal-800/90 rounded-lg flex items-center justify-center mb-4
                           group-hover:bg-white group-hover:text-lime-950 transition-colors"
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white group-hover:text-lime-950" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold mb-1 text-white leading-tight break-words">
                {item.title}
              </h3>
            </div>

            {/* Bottom: description in normal flow so it never overlaps the title */}
            <div className="mt-3 bg-teal-900/30 text-teal-50 rounded-md p-2 sm:p-4">
              <p className="text-sm sm:text-base leading-relaxed break-words">
                {item.description}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  </div>
</section>
  )
}
