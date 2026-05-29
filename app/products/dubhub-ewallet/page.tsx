import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="DubHub E-Wallet"
      subtitle="A simple, easy-to-use wallet for receiving and sending funds with power."
      description="A simple wallet experience for receiving, sending, linking accounts, and creating virtual cards on the fly."
      builtFor={[
        "Gaming-oriented use cases",
        "Stored-value programs",
        "Wallet users",
        "Platforms needing virtual card functionality"
      ]}
      problem="Wallet users need simple ways to receive funds, send funds, link accounts, and access virtual card functionality."
      solution="DubHub E-Wallet provides a simple wallet experience for receiving and sending funds, linking consumer accounts, and creating virtual cards on the fly."
      result="A flexible e-wallet experience for gaming-oriented use cases and broader applications."
      features={[
        {
          title: "Create virtual cards on the fly",
          copy: "Instantly generate virtual cards with custom balance limits for immediate transactions and secure online payments."
        },
        {
          title: "Link accounts with ease to transfer within consumer accounts",
          copy: "Integrate bank accounts and cards to smoothly move balances between consumer and digital wallet accounts."
        },
        {
          title: "Secure, easy to use, and gaming oriented with any application in mind",
          copy: "Enjoy a secure, intuitive digital wallet designed with gaming ecosystems in mind but engineered for any broader application."
        }
      ]}
      websiteUrl="www.dubhubwallet.com"
      variant="wallet"
    />
  );
}
