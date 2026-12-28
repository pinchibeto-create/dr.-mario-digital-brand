import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/site/SpecialtyPage";
import { specialtyHead } from "@/lib/specialties";

export const Route = createFileRoute("/calculos-renales")({
  head: () => specialtyHead("calculos-renales"),
  component: () => <SpecialtyPage slug="calculos-renales" />,
});
