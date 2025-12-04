import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQs() {

    const faqs = [
        {
            question: "How to create an account on My Bit Store?",
            answer: "My Bit Store is a platform that allows you to buy and sell Bitcoin at the best price in the market.",
        },
        {
            question: "How to create an account on My Bit Store?",
            answer: "My Bit Store is a platform that allows you to buy and sell Bitcoin at the best price in the market.",
        },
        {
            question: "How to create an account on My Bit Store?",
            answer: "My Bit Store is a platform that allows you to buy and sell Bitcoin at the best price in the market.",
        },
        {
            question: "How to create an account on My Bit Store?",
            answer: "My Bit Store is a platform that allows you to buy and sell Bitcoin at the best price in the market.",
        },
        {
            question: "How to create an account on My Bit Store?",
            answer: "My Bit Store is a platform that allows you to buy and sell Bitcoin at the best price in the market.",
        }
    ];
    return (
        <>
            <h2 className="text-2xl md:text-4xl">FAQs</h2>
            <Accordion
                type="single"
                collapsible
                className="w-full"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 w-full">
                    {faqs.map((faq, index) => (
                        <div key={index} className="col-span-1 w-full">
                            <AccordionItem value={`item-${index + 1}`}>
                                <AccordionTrigger>{faq.question}</AccordionTrigger>
                                <AccordionContent className="flex flex-col gap-4 text-balance">
                                    <p>{faq.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        </div>
                    ))}
                </div>
            </Accordion>

        </>
    );
}