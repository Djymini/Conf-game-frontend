import { SectionIntro } from "../components/section-introduction/SectionIntro";
import { SectionPresentation } from "../components/section-presentation/SectionPresentation";
import { SectionTutoriel } from "../components/section-tutoriel/SectionTutoriel";

export function HomePage() {
  return (
    <main>
      <SectionIntro />
      <SectionPresentation />
      <SectionTutoriel />
    </main>
  );
}
