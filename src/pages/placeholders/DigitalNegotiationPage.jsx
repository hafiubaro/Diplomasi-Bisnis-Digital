import EmptyStateCard from "../../components/EmptyStateCard";
import SectionCard from "../../components/SectionCard";

function DigitalNegotiationPage() {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Digital Negotiation & e-Signature Platform"
        subtitle="Elegant placeholder page for the third integrated case study."
      >
        <div className="space-y-4 text-sm leading-7 text-slate-300">
          <p>
            This page is prepared as part of the same shared academic system,
            not as a separate standalone app.
          </p>
          <p>
            Later, it can contain negotiation workflow, document status,
            approval flow, and digital signature tracking features while still
            using the same UI system.
          </p>
        </div>
      </SectionCard>

      <EmptyStateCard
        title="Placeholder page is active"
        description="Your teammate can continue from here later without needing to rebuild the whole app structure, because the shared dashboard, layout, and routing are already integrated."
      />
    </div>
  );
}

export default DigitalNegotiationPage;