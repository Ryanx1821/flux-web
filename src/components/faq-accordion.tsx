"use client"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function FaqAccordion({ faqs }: { faqs: { question: string, answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="card-dark rounded-xl overflow-hidden transition-colors">
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
          >
            <span className="font-bold text-white pr-4">{faq.question}</span>
            <ChevronDown
              className={`w-5 h-5 text-red-500 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? "max-h-48 pb-5 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
