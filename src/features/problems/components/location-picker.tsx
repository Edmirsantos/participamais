"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/ui/skeleton";
import type { Coordinates } from "@/types/domain";

const LocationPickerMap = dynamic(() => import("@/features/problems/components/location-picker-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full rounded-none" />
});

export function LocationPicker(props: { value: Coordinates; onChange: (coordinates: Coordinates) => void }) {
  return <LocationPickerMap {...props} />;
}
