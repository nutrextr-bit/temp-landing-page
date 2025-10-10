"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
//heleo
export function FAQ() {
  return (
    <section id="faq" className="container mx-auto px-6 py-12 md:py-16">
      <h2 className="text-3xl md:text-4xl font-bold">FAQ</h2>
      <Accordion type="single" collapsible className="mt-6">
        <AccordionItem value="q1">
          <AccordionTrigger>When will Nutrextr launch?</AccordionTrigger>
          <AccordionContent>Currently in prototype stage, launching soon.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>Are these jellies safe?</AccordionTrigger>
          <AccordionContent>
            We are working with certified nutrition experts and labs to ensure safety and efficacy.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q3">
          <AccordionTrigger>How can I be part of testing?</AccordionTrigger>
          <AccordionContent>Sign up for early access above.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  )
}
