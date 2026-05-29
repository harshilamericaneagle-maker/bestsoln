import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Card Programs"
      subtitle="Card Programs with Flexibility"
      description="Virtual, physical, GPR, and single-load card programs designed around flexible payment program needs."
      builtFor={[
        "Program managers",
        "Fintechs",
        "Brands",
        "Organizations launching virtual, physical, GPR, or single-load card programs"
      ]}
      problem="Launching a card program requires structure, compliance awareness, bank/processor coordination, and a clear activation workflow."
      solution="BEST helps shape the concept, prepare the program, and support the workflow needed to bring custom card programs to life."
      result="A reliable ecosystem workflow for end-to-end card activation."
      features={[
        {
          title: "Discuss your concept",
          copy: "We go to work to bring your card program to life."
        },
        {
          title: "Compliance Proof it.",
          copy: "Meet the team with decades in experience."
        },
        {
          title: "Make it yours.",
          copy: "Package it up for the bank and take it live."
        }
      ]}
      variant="cards"
    />
  );
}
