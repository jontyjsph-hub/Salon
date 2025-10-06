import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need to book in advance?',
    answer:
      'Yes, booking in advance helps us reserve your stylist and time slot. We recommend booking at least 2-3 days ahead for regular services and 1-2 weeks for bridal services.',
  },
  {
    question: 'Do you offer bridal trial sessions?',
    answer:
      'Yes, we highly recommend trial sessions before weddings. This allows us to perfect your look and ensures you feel confident on your special day.',
  },
  {
    question: 'What products do you use?',
    answer:
      'We only use premium salon-grade brands for safe and lasting results. Our products are carefully selected to suit different hair and skin types.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We require at least 24 hours notice for cancellations or rescheduling. Late cancellations may be subject to a fee.',
  },
  {
    question: 'Do you provide home service?',
    answer:
      'Yes, we offer home services for bridal packages and special occasions. Please contact us for availability and pricing.',
  },
  {
    question: 'Are walk-ins accepted?',
    answer:
      'While we welcome walk-ins, availability cannot be guaranteed. We highly recommend booking an appointment to avoid waiting.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-5xl font-bold mb-4 text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to know about our services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-rose-50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="text-white" size={20} />
                  ) : (
                    <Plus className="text-white" size={20} />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 animate-fade-in">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
