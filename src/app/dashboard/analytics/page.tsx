import { Metadata } from "next";
import { requireTenantUser } from "@/lib/auth";
import { getTenantPlanLimits } from "@/lib/plan-limits";
import { AnalyticsClient } from "./analytics-client";
import { getAnalyticsData } from "./actions";
import type { DateRange } from "./types";
import { isLimitedAnalyticsPlan } from "../_data/metrics";

export const metadata: Metadata = {
    title: "Analytics | Dashboard",
    description: "Track your store performance and insights.",
};

interface AnalyticsPageProps {
    searchParams: Promise<{ range?: string; from?: string; to?: string }>;
}

export default async function AnalyticsPage({ searchParams }: AnalyticsPageProps) {
    const user = await requireTenantUser();
    const limits = await getTenantPlanLimits(user.tenantId);
    const params = await searchParams;

    const planName = limits.planName;
    const isLimitedPlan = isLimitedAnalyticsPlan(planName);
    const isProTier = planName === "Pro";

    const requestedRange = (params.range as DateRange) || "30d";
    const validRanges: DateRange[] = ["today", "7d", "30d", "90d", "year", "12m", "custom"];
    const allowedForLimited: DateRange[] = ["today", "7d", "30d", "90d"];
    const maxRange = isLimitedPlan
        ? (allowedForLimited.includes(requestedRange) ? requestedRange : "30d")
        : isProTier
            ? requestedRange
            : (["today", "7d", "30d", "90d"].includes(requestedRange) ? requestedRange : "30d");
    const range = validRanges.includes(maxRange as DateRange) ? maxRange as DateRange : "30d";

    const data = await getAnalyticsData(range, params.from, params.to);

    return (
        <AnalyticsClient
            data={data}
            currency="NPR"
            dateRange={range}
            isFreeTier={isLimitedPlan}
            isProTier={isProTier}
        />
    );
}
