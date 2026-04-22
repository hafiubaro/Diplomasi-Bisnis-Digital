import EmptyStateCard from "../../components/EmptyStateCard";
import SectionCard from "../../components/SectionCard";

function TradeAnalyticsPage() {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Trade Data Analytics & Benchmarking"
        subtitle="Placeholder module prepared for future team implementation."
      >
        <div className="space-y-4 text-sm leading-7 text-slate-300">
          <p>
            This page is intentionally designed as a clean placeholder so the
            whole project still feels like one integrated enterprise system.
          </p>
          <p>
            The visual language, spacing, card style, and layout are kept
            consistent with the Supply Chain module for a premium and cohesive
            presentation.
          </p>
        </div>
      </SectionCard>

      <EmptyStateCard
        title="Module ready for future development"
        description="This case study can later be filled with benchmarking charts, trade indicators, comparative analytics, and external trade-data insights by your teammate."
      />
    </div>
  );
}

export default TradeAnalyticsPage;