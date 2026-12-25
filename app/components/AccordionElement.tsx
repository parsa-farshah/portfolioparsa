"use client";
import myData from "../store";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const AccordionElement = () => {
  const { theme } = myData();

  const items = [
    {
      value: "availability",
      trigger: "Are you available for new work?",
      content:
        "Yes. I work full-time as a front-end developer and take on a limited number of freelance projects. I'm also open to new full-time opportunities.",
    },
    {
      value: "technologies",
      trigger: "What technologies do you work with?",
      content:
        "My core stack is Next.js, React, TypeScript and Tailwind CSS. I use TanStack Query and Zustand for data and state, and GSAP for animation. I'm currently expanding into back-end development with C# and ASP.NET Core.",
    },
    {
      value: "approach",
      trigger: "How do you approach a new project?",
      content:
        "Every project starts with the business goal: who the users are and what success looks like. From there I plan a clean structure, build reusable components and share progress at every step, so the result works well today and is easy to grow tomorrow.",
    },
  ];

  return (
    <div className="flex justify-center  relative z-50">
      <Accordion
        type="single"
        collapsible
        className="w-[80%] md:w-[50%] rounded-lg border border-outline"
        defaultValue="availability"
      >
        {items.map((item) => (
          <AccordionItem
            key={item.value}
            value={item.value}
            className={`border-b px-4 last:border-b-0 border-outline ${theme ? "text-black" : "text-white"}`}
          >
            <AccordionTrigger>{item.trigger}</AccordionTrigger>
            <AccordionContent>{item.content}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default AccordionElement;
