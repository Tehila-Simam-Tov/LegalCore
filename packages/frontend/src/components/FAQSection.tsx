
import { useState } from "react";

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is your definition for JusticeTech tools?",
      answer: "The platform must serve individuals directly (B2C). It must help users deal with civil legal issues or processes, beyond just access to information. The primary service must be delivered through technology and manual or lawyer involvement should be minimal or optional, not required for core use."
    },
    {
      question: "What is JustLaw's mission?",
      answer: "JustLaw's mission is to democratize access to justice through technology innovation. We accelerate legal tech startups, connect stakeholders globally, and create solutions that make justice more accessible to everyone."
    },
    {
      question: "How can startups join the Global Accelerator?",
      answer: "Startups can apply through our online application process. We look for innovative legal technology solutions with global impact potential. Selected startups receive funding, mentorship, and access to our global network."
    },
    {
      question: "How does the Stakeholders Directory work?",
      answer: "Our directory connects legal professionals, investors, tech companies, and innovators worldwide. Members can find partners, collaborators, and experts in the legal technology ecosystem to drive innovation and growth."
    },
    {
      question: "What is JustLaw's expansion plan for Europe?",
      answer: "We're expanding our proven Israeli model to key European markets. This includes establishing local accelerator programs, building regional partnerships, and adapting our solutions to European legal systems."
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about JustLaw and our mission to revolutionize legal technology.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-2xl overflow-hidden"
            >
              <button
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                <span className="text-lg font-semibold">{faq.question}</span>
                <svg
                  className={`w-6 h-6 transition-transform ${
                    openFAQ === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openFAQ === index && (
                <div className="px-8 pb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
