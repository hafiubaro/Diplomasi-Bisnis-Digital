export const supplierData = [
  {
    id: 1,
    name: "Andes Raw Materials",
    country: "Chile",
    category: "Raw Material",
    riskLevel: "Medium",
    riskScore: 62,
    status: "Monitor",
    leadTime: 12,
    note: "Stable supply, but exposed to port congestion.",
  },
  {
    id: 2,
    name: "Baltic Components",
    country: "Poland",
    category: "Component",
    riskLevel: "Low",
    riskScore: 34,
    status: "Stable",
    leadTime: 8,
    note: "Consistent performance and short lead time.",
  },
  {
    id: 3,
    name: "EastBridge Industrial",
    country: "China",
    category: "Electronics",
    riskLevel: "High",
    riskScore: 84,
    status: "Critical",
    leadTime: 21,
    note: "High geopolitical exposure and shipment uncertainty.",
  },
  {
    id: 4,
    name: "Nordic Packaging",
    country: "Sweden",
    category: "Packaging",
    riskLevel: "Low",
    riskScore: 29,
    status: "Stable",
    leadTime: 7,
    note: "Recommended for long-term backup sourcing.",
  },
];

export const inventoryData = [
  {
    id: 1,
    itemName: "Wheat Stock",
    currentStock: 240,
    minimumStock: 180,
    unit: "tons",
    bufferStatus: "Safe",
  },
  {
    id: 2,
    itemName: "Packaging Film",
    currentStock: 72,
    minimumStock: 100,
    unit: "rolls",
    bufferStatus: "Low",
  },
  {
    id: 3,
    itemName: "Industrial Sensor",
    currentStock: 35,
    minimumStock: 25,
    unit: "units",
    bufferStatus: "Safe",
  },
  {
    id: 4,
    itemName: "Cold Storage Box",
    currentStock: 14,
    minimumStock: 20,
    unit: "units",
    bufferStatus: "Low",
  },
];

export const simulationData = [
  {
    id: 1,
    scenarioName: "Port Disruption in East Asia",
    disruptionType: "Logistics Delay",
    duration: 14,
    impact: "High",
    estimatedCost: 18000,
    recommendation: "Switch 40% sourcing to Nordic Packaging and Poland route.",
  },
  {
    id: 2,
    scenarioName: "Export Restriction on Key Components",
    disruptionType: "Trade Restriction",
    duration: 21,
    impact: "High",
    estimatedCost: 26500,
    recommendation: "Activate alternative supplier and raise inventory buffer.",
  },
  {
    id: 3,
    scenarioName: "Seasonal Demand Spike",
    disruptionType: "Demand Surge",
    duration: 10,
    impact: "Medium",
    estimatedCost: 9500,
    recommendation: "Add temporary safety stock for critical items.",
  },
];

export const userData = [
  {
    id: 1,
    name: "Alya Firdaus",
    email: "alya@fne-prototype.com",
    team: "Operations",
    status: "Active",
  },
  {
    id: 2,
    name: "Rafi Pratama",
    email: "rafi@fne-prototype.com",
    team: "Risk Analysis",
    status: "Active",
  },
  {
    id: 3,
    name: "Naila Rahma",
    email: "naila@fne-prototype.com",
    team: "Procurement",
    status: "Inactive",
  },
];

export const auditData = [
  {
    id: 1,
    action: "Updated supplier risk score",
    actor: "Rafi Pratama",
    module: "Risk Analysis",
    timestamp: "2026-03-10 09:15",
  },
  {
    id: 2,
    action: "Adjusted minimum stock threshold",
    actor: "Alya Firdaus",
    module: "Inventory",
    timestamp: "2026-03-10 10:40",
  },
  {
    id: 3,
    action: "Created disruption simulation",
    actor: "System Analyst",
    module: "Simulation",
    timestamp: "2026-03-10 11:05",
  },
];

export const recommendationData = [
  {
    id: 1,
    title: "Increase buffer for high-risk imported components",
    description:
      "Critical imported items should have a higher safety stock due to unstable lead time and geopolitical pressure.",
    priority: "High",
  },
  {
    id: 2,
    title: "Diversify sourcing for electronics suppliers",
    description:
      "Avoid single-country dependency by activating at least one lower-risk alternative supplier.",
    priority: "High",
  },
  {
    id: 3,
    title: "Promote nearshoring for packaging and fast-moving goods",
    description:
      "Shorter routes can reduce disruption exposure and improve recovery speed during incidents.",
    priority: "Medium",
  },
];

export const monthlyTrendData = [
  { month: "Jan", riskScore: 42, activeSuppliers: 18 },
  { month: "Feb", riskScore: 55, activeSuppliers: 20 },
  { month: "Mar", riskScore: 63, activeSuppliers: 21 },
  { month: "Apr", riskScore: 59, activeSuppliers: 19 },
  { month: "May", riskScore: 68, activeSuppliers: 22 },
  { month: "Jun", riskScore: 74, activeSuppliers: 24 },
];

export const supplyOverviewTrendData = [
  { month: "Jan", riskIndex: 48, inventoryHealth: 72 },
  { month: "Feb", riskIndex: 58, inventoryHealth: 68 },
  { month: "Mar", riskIndex: 54, inventoryHealth: 74 },
  { month: "Apr", riskIndex: 66, inventoryHealth: 63 },
  { month: "May", riskIndex: 61, inventoryHealth: 76 },
  { month: "Jun", riskIndex: 57, inventoryHealth: 81 },
];

export const supplyAlerts = [
  {
    id: 1,
    title: "High risk supplier detected",
    detail: "EastBridge Industrial shows elevated geopolitical exposure.",
    type: "critical",
  },
  {
    id: 2,
    title: "Low inventory buffer",
    detail: "Packaging Film is below the recommended minimum threshold.",
    type: "warning",
  },
  {
    id: 3,
    title: "Scenario recommendation ready",
    detail: "Alternative sourcing plan is available for review.",
    type: "info",
  },
];

export const simulationTrendData = [
  { name: "Scenario A", impactScore: 82, estimatedCost: 18000 },
  { name: "Scenario B", impactScore: 74, estimatedCost: 26500 },
  { name: "Scenario C", impactScore: 58, estimatedCost: 9500 },
];