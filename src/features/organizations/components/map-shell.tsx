"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui/skeleton";
import type { CommunityProblem, Organization } from "@/types/domain";

const CommunityMap = dynamic(() => import("@/features/organizations/components/community-map"), {
  ssr: false,
  loading: () => <Skeleton className="min-h-[28rem] w-full rounded-none" />
});

export function MapShell({ problems, organizations }: { problems: CommunityProblem[]; organizations: Organization[] }) {
  return <CommunityMap problems={problems} organizations={organizations} />;
}
