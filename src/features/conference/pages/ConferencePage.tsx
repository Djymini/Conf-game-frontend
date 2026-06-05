import { AgendaCarousel } from "@/features/conference/components/agenda-carousel/AgendaCarousel";
import { HighlightingConference } from "@/features/conference/components/highlighting-conference/HighlightingConference";

export function ConferencePage() {
  return (
    <main>
      <HighlightingConference />
      <AgendaCarousel />
    </main>
  );
}
