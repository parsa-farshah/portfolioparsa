import Card from "./shared/Card";

// Service packages (no fixed prices; visitors ask for a quote)
export function TabsDemo() {
  return (
    <div className="w-full mx-auto flex justify-center">
      <section className="p-5 w-fit flex flex-col gap-10 lg:flex-row">
        <Card
          title="Landing Page"
          description="A focused one-page website that presents your product or service clearly."
          buttonText="Get a Quote"
          items={[
            "Custom responsive design",
            "Smooth GSAP animations",
            "SEO-ready structure",
            "Fast loading on all devices",
          ]}
        ></Card>
        <Card
          title="Web Application"
          description="A full front-end for your product — built to grow with your business."
          buttonText="Get a Quote"
          items={[
            "Multi-page app with Next.js & TypeScript",
            "Integration with your API or backend",
            "Admin panel or dashboard",
            "Clean architecture, easy to extend later",
          ]}
        ></Card>
      </section>
    </div>
  );
}
