import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/site/SpecialtyPage";
import { specialtyHead } from "@/lib/specialties";

export const Route = createFileRoute("/prostata")({
  head: () => specialtyHead("prostata"),
  component: () => <SpecialtyPage slug="prostata" />,
});
