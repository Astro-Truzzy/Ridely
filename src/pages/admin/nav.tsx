import {
LayoutDashboard,
Users,
Package,
Wallet,
ShieldCheck,
BarChart3,
ScrollText,
} from "lucide-react";

export type SectionId =
| "overview"
| "users"
| "deliveries"
| "finance"
| "verification"
| "traffic"
| "audit";

export interface NavItem {
id: SectionId;
label: string;
icon: React.ReactNode;
badge?: number;
}

const ICON = "w-5 h-5 shrink-0";

/** One-line description of what a section is for (tooltip + command palette). */
export const SECTION_DESC: Record<SectionId, string> = {
 overview: "Platform totals and live activity",
 users: "Customer and rider accounts, wallets, waitlist",
 deliveries: "Delivery volume plus live trips",
 finance: "Revenue, wallet float, ledger trail",
 verification: "Rider document queue and decisions",
 traffic: "Visits to the marketing site",
 audit: "Append-only record of every admin write",
};

export const SECTION_TITLES: Record<SectionId, string> = {
overview: "Overview",
users: "Users",
deliveries: "Deliveries",
finance: "Finance",
verification: "Verification",
traffic: "Traffic",
audit: "Audit log",
};

export function buildNav(pendingVerifications: number): NavItem[] {
return [
{ id: "overview", label: "Overview", icon: <LayoutDashboard className={ICON} /> },
 // Labels stay short; SECTION_DESC carries the explanation.
{ id: "users", label: "Users", icon: <Users className={ICON} /> },
{ id: "deliveries", label: "Deliveries", icon: <Package className={ICON} /> },
{ id: "finance", label: "Finance", icon: <Wallet className={ICON} /> },
{
id: "verification",
label: "Verification",
icon: <ShieldCheck className={ICON} />,
badge: pendingVerifications || undefined,
},
{ id: "traffic", label: "Traffic", icon: <BarChart3 className={ICON} /> },
{ id: "audit", label: "Audit log", icon: <ScrollText className={ICON} /> },
];
}
