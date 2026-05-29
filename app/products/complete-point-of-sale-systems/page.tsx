import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Complete Point of Sale Systems"
      subtitle="POS solutions for cannabis, retail, compliance workflows, and CTR reporting."
      description="Complete point-of-sale systems built around reporting, reconciliation, compliance workflows, and specialized business needs."
      builtFor={[
        "Cannabis",
        "Retail",
        "C-stores",
        "Compliance-driven operators"
      ]}
      problem="Cannabis, retail, C-store, and compliance-heavy businesses need point-of-sale workflows that support reporting, reconciliation, and CTR-related processes."
      solution="BEST supports complete point-of-sale systems with reporting, compliance workflow visibility, and operational support."
      result="POS solutions built for cannabis, retail, compliance workflows, and CTR reporting."
      features={[
        {
          title: "Cannabis workflows",
          copy: "State-compliant checkout rails, automated margin calculations, and secure local cash-reconciliation dashboards."
        },
        {
          title: "Retail and C-store operations",
          copy: "High-frequency station syncing, dynamic receipt generation, card network terminals, and multi-lane setups."
        },
        {
          title: "Compliance reporting",
          copy: "Continuous regulatory logging, automated auditing logs, BSA compliance triggers, and bank-ready files."
        },
        {
          title: "CTR reporting",
          copy: "Real-time Currency Transaction Report automation to handle high-volume cash receipts without operational friction."
        },
        {
          title: "Reconciliation",
          copy: "Automated ledger matching to link sales numbers, bank statements, and card deposits under single systems."
        },
        {
          title: "Activity monitoring",
          copy: "Live checkout stream logging, transaction velocity alerts, and high-security exception queue consoles."
        }
      ]}
      variant="reporting"
    />
  );
}
