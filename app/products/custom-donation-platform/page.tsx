import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Donation Platform"
      subtitle="Donations with Impact."
      description="Built with reporting and donor engagement in mind."
      builtFor={[
        "Houses of worship",
        "Nonprofits",
        "Membership organizations",
        "Donor-based programs"
      ]}
      problem="Donation platforms need more than payment collection. They need speed, communication, donor engagement, reporting, and tax-ready records."
      solution="BEST supports donation flows with payment processing, SMS communication, custom donation types, reporting, and donor-focused tools."
      result="A donation experience built with reporting and donor engagement in mind."
      features={[
        {
          title: "Giving at the speed of light",
          copy: "Your payment to your house of worship or non-for profit is processed quickly and securely."
        },
        {
          title: "Includes the power of communication",
          copy: "Not only can one make a donation, they can communicate via our powerful instant SMS service whether it be for prayer or to blast out a message to the membership."
        },
        {
          title: "Complete Reporting",
          copy: "On-line reporting including custom donation types, custom logos, complete reporting and full tax form generation."
        }
      ]}
      variant="donations"
    />
  );
}
