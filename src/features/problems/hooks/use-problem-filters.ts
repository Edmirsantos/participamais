"use client";

import { useMemo, useState } from "react";

import type { CommunityProblem, District, ProblemCategory, ProblemStatus } from "@/types/domain";

export interface ProblemFilters {
  query: string;
  category: ProblemCategory | "all";
  district: District | "all";
  status: ProblemStatus | "all";
}

const initialFilters: ProblemFilters = {
  query: "",
  category: "all",
  district: "all",
  status: "all"
};

export function useProblemFilters(problems: CommunityProblem[], initial?: Partial<ProblemFilters>) {
  const [filters, setFilters] = useState<ProblemFilters>({ ...initialFilters, ...initial });

  const filteredProblems = useMemo(() => {
    const normalizedQuery = filters.query.trim().toLocaleLowerCase("pt");
    return problems.filter((problem) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${problem.title} ${problem.description} ${problem.locality}`
          .toLocaleLowerCase("pt")
          .includes(normalizedQuery);
      const matchesCategory = filters.category === "all" || problem.category === filters.category;
      const matchesDistrict = filters.district === "all" || problem.district === filters.district;
      const matchesStatus = filters.status === "all" || problem.status === filters.status;
      return matchesQuery && matchesCategory && matchesDistrict && matchesStatus;
    });
  }, [filters, problems]);

  return { filters, setFilters, filteredProblems, resetFilters: () => setFilters(initialFilters) };
}
