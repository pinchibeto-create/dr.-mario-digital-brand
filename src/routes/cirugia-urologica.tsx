import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/site/SpecialtyPage";
import { specialtyHead } from "@/lib/specialties";

export const Route = createFileRoute("/cirugia-urologica")({
  head: () => specialtyHead("cirugia-urologica"),
  component: () => <SpecialtyPage slug="cirugia-urologica" />,
});
