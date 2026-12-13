"use client";

import { ArrowLeft, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";

const FAQ_ITEMS = [
  {
    question: "How does Buy Me calculate the best price?",
    answer:
      "We compare each store's item price plus any delivery charge in BDT so the total checkout price is shown transparently.",
  },
  {
    question: "How do Price Tracker alerts work?",
    answer:
      "Tap the Bell icon on any product comparison page or update your target price in the Price Tracker tab. When a store matches or drops below your target, you receive an alert in Notifications.",
  },
  {
    question: "How do I use Visual Scan?",
    answer:
      "Open the Scan tab or click Upload Photo on the home screen to upload or capture a product photo and match catalog offers.",
  },
  {
    question: "Which Bangladeshi stores are compared?",
    answer:
      "Buy Me tracks verified offers across major Bangladeshi retailers including Pickaboo, Star Tech, Gadget & Gear, Daraz, and Ryans Computers.",
  },
];

export default function HelpPage() {
  const goBack = useAppBack(ROUTES.PROFILE);

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-base font-extrabold text-slate-900">Help & FAQ</h1>
      </header>

      <section className="space-y-3 px-4 pt-4 pb-24">
        {FAQ_ITEMS.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
          >
            <div className="flex items-start gap-2.5">
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
              <div>
                <h2 className="text-xs font-extrabold text-slate-900">
                  {item.question}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
