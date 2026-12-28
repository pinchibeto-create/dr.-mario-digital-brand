import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/site/SpecialtyPage";
import { specialtyHead } from "@/lib/specialties";

export const Route = createFileRoute("/endourologia")({
  head: () => specialtyHead("endourologia"),
  component: () => <SpecialtyPage slug="endourologia" />,
});
