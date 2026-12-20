import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { APPLY_URL } from '@/data/courses';
import { publishedCashomFaq } from '@/data/cashomFaq';

const CashomFaq = () => (
  <section id="faq" className="py-16 bg-parchment border-t border-ink-brown/10">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-cashom-brown text-xs font-sans font-semibold tracking-[0.2em] uppercase mb-4">
          FAQ
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-cashom-brown mb-10">
          Frequently asked questions
        </h2>

        <div className="space-y-10">
          {publishedCashomFaq.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-cashom-brown mb-2">
                {group.heading}
              </h3>
              {group.note && (
                <p className="inline-flex rounded-full bg-cashom-brown/10 text-cashom-brown text-[0.65rem] font-sans font-semibold tracking-[0.12em] uppercase px-3 py-1 mb-3">
                  {group.note}
                </p>
              )}
              <Accordion type="multiple" className="border-t border-cashom-brown/25">
                {group.items.map((item) => (
                  <AccordionItem
                    key={item.question}
                    value={item.question}
                    className="border-cashom-brown/25"
                  >
                    <AccordionTrigger className="text-left text-base font-sans font-semibold text-ink-brown gap-4 hover:no-underline hover:text-cashom-brown [&>svg]:text-cashom-brown">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-ink-brown/75 leading-relaxed space-y-3">
                      {item.answer && <p>{item.answer}</p>}
                      {item.list && (
                        <ul className="list-disc pl-5 space-y-1.5 marker:text-cashom-brown">
                          {item.list.map((entry) => (
                            <li key={entry}>{entry}</li>
                          ))}
                        </ul>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={APPLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-cashom-brown text-white font-sans font-semibold px-8 py-4 hover:bg-cashom-brown/90 transition-colors"
          >
            Apply for the Initiation
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default CashomFaq;
