import { Link } from "react-router-dom";
import {
  Boxes,
  ShieldCheck,
  BarChart3,
  FilePenLine,
  ArrowRight,
  Sparkles,
  Layers3,
  ChartSpline,
} from "lucide-react";
import SectionCard from "../../components/SectionCard";
import StatCard from "../../components/StatCard";
import RevealOnScroll from "../../components/RevealOnScroll";
import LineTrendChart from "../../components/LineTrendChart";
import { monthlyTrendData } from "../../data/dummyData";

const caseStudies = [
  {
    title: "Supply Chain Resilience",
    description: "Risk, inventory, simulation, recommendation.",
    to: "/supply-chain",
    badge: "01",
    icon: <ShieldCheck size={30} />,
    tone: "green",
    buttonClass: "primary-btn",
  },
  {
    title: "Trade Data Analytics",
    description: "Benchmarking and comparative trade insights.",
    to: "/trade-analytics",
    badge: "02",
    icon: <BarChart3 size={30} />,
    tone: "blue",
    buttonClass: "secondary-btn",
  },
  {
    title: "Digital Negotiation",
    description: "Negotiation flow and e-signature placeholder.",
    to: "/digital-negotiation",
    badge: "03",
    icon: <FilePenLine size={30} />,
    tone: "orange",
    buttonClass: "secondary-btn",
  },
];

function HubDashboardPage() {
  return (
    <div className="space-y-6">
      <RevealOnScroll>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={<Boxes size={22} />}
            label="Modules"
            value="3"
            description="All case studies are connected in one system."
            tone="indigo"
          />
          <StatCard
            icon={<ShieldCheck size={22} />}
            label="Primary Focus"
            value="Supply Chain"
            description="This is the most complete module right now."
            tone="green"
          />
          <StatCard
            icon={<Layers3 size={22} />}
            label="Stack"
            value="React + Tailwind"
            description="Simple frontend prototype for coursework."
            tone="blue"
          />
          <StatCard
            icon={<Sparkles size={22} />}
            label="Style"
            value="Modern UI"
            description="Brighter, cleaner, and easier to scan."
            tone="orange"
          />
        </section>
      </RevealOnScroll>

      <RevealOnScroll delay={80}>
        <SectionCard
          title="System Trend"
          subtitle="Interactive summary chart"
          rightSlot={
            <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 md:flex">
              <ChartSpline size={16} />
              Last 6 months
            </div>
          }
        >
          <LineTrendChart data={monthlyTrendData} />
        </SectionCard>
      </RevealOnScroll>

      <RevealOnScroll delay={100}>
        <SectionCard
          title="Case Study Modules"
          subtitle="Choose a module to continue"
        >
          <div className="grid gap-5 xl:grid-cols-3">
            {caseStudies.map((item, index) => {
              const toneStyle =
                item.tone === "green"
                  ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                  : item.tone === "blue"
                  ? "bg-sky-50 text-sky-600 border-sky-100"
                  : "bg-orange-50 text-orange-600 border-orange-100";

              return (
                <RevealOnScroll key={item.title} delay={150 + index * 120}>
                  <div className="hover-lift rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-[22px] border ${toneStyle}`}
                      >
                        {item.icon}
                      </div>

                      <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-semibold text-slate-500">
                        {item.badge}
                      </div>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <Link to={item.to} className={`${item.buttonClass} mt-6`}>
                      Open Module
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </SectionCard>
      </RevealOnScroll>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <RevealOnScroll delay={120}>
          <SectionCard
            title="Why this hub exists"
            subtitle="One entry point, simpler navigation"
          >
            <div className="space-y-4 text-sm leading-7 text-slate-500">
              <p>This hub keeps all case studies inside one consistent system.</p>
              <p>
                The layout is cleaner now so users can focus on actions instead
                of reading long paragraphs.
              </p>
            </div>
          </SectionCard>
        </RevealOnScroll>

        <RevealOnScroll delay={180}>
          <SectionCard
            title="Current Scope"
            subtitle="What is already available"
          >
            <div className="grid gap-3">
              {[
                "Shared login",
                "Integrated dashboard hub",
                "Complete supply chain module",
                "Placeholder modules",
                "Export JSON / CSV",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </SectionCard>
        </RevealOnScroll>
      </div>
    </div>
  );
}

export default HubDashboardPage;