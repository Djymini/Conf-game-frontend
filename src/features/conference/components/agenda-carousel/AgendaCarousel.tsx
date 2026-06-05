import { useState, useRef, useEffect } from "react";
import styles from "./AgendaCarousel.module.css";
import { ConferenceItem } from "@/features/conference/components/conference-item/ConferenceItem";
import { generateNextMonths } from "../../utilitis/generate-next-month";

const mockConferences = [
  { id: 1, title: "State of Play", date: "2026-12-17T03:24:00" },
  { id: 2, title: "Wholesome Snack", date: "2026-07-17T03:24:00" },
  { id: 3, title: "Summer Game Fest", date: "2026-07-17T03:24:00" },
  { id: 4, title: "Xbox Showcase", date: "2026-07-17T03:24:00" },
  { id: 5, title: "Nintendo Direct", date: "2026-06-17T03:24:00" },
  { id: 6, title: "State of Play", date: "2026-07-17T03:24:00" },
  { id: 7, title: "Wholesome Snack", date: "2026-07-17T03:24:00" },
  { id: 8, title: "Summer Game Fest", date: "2026-07-17T03:24:00" },
  { id: 9, title: "Xbox Showcase", date: "2026-10-17T03:24:00" },
  { id: 10, title: "Nintendo Direct", date: "2026-10-17T03:24:00" },
  { id: 11, title: "State of Play", date: "2026-10-17T03:24:00" },
  { id: 12, title: "Wholesome Snack", date: "2026-11-17T03:24:00" },
  { id: 13, title: "Summer Game Fest", date: "2026-12-17T03:24:00" },
  { id: 14, title: "Xbox Showcase", date: "2026-10-17T03:24:00" },
  { id: 15, title: "Nintendo Direct", date: "2026-10-17T03:24:00" },
  { id: 16, title: "State of Play", date: "2026-07-17T03:24:00" },
  { id: 17, title: "Wholesome Snack", date: "2026-07-17T03:24:00" },
  { id: 18, title: "Summer Game Fest", date: "2026-07-17T03:24:00" },
  { id: 19, title: "Xbox Showcase", date: "2026-07-17T03:24:00" },
  { id: 20, title: "Nintendo Direct", date: "2026-06-17T03:24:00" },
  { id: 21, title: "State of Play", date: "2026-07-17T03:24:00" },
  { id: 22, title: "Wholesome Snack", date: "2026-07-17T03:24:00" },
  { id: 23, title: "Summer Game Fest", date: "2026-07-17T03:24:00" },
  { id: 24, title: "Xbox Showcase", date: "2026-07-17T03:24:00" },
  { id: 25, title: "Nintendo Direct", date: "2026-06-17T03:24:00" },
];

export function AgendaCarousel() {
  const [months, setMonths] = useState<
    { id: string; name: string; month: number; year: number }[]
  >([]);
  const [activeTabMonth, setActiveTabMonth] = useState<{
    month: number;
    year: number;
  }>({ month: 0, year: 0 });
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nextDate: {
      id: string;
      name: string;
      month: number;
      year: number;
    }[] = generateNextMonths(12);
    setMonths(nextDate);
    if (nextDate.length > 0) {
      setActiveTabMonth({ month: nextDate[0].month, year: nextDate[0].year });
    }
  }, []);

  const filteredConferences = mockConferences.filter(
    (conf) =>
      new Date(conf.date).getMonth() === activeTabMonth.month &&
      new Date(conf.date).getFullYear() === activeTabMonth.year,
  );

  function scrollLeft() {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  }

  function scrollRight() {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  }

  return (
    <div className={styles.agendaContainer}>
      <div className={styles.agendaTabsWrapper}>
        {months.map((m) => (
          <button
            key={m.id}
            className={`${styles.agendaTabsButton} ${activeTabMonth.month === m.month && activeTabMonth.month === m.year ? styles.agendaActiveTab : ""}`}
            onClick={() => setActiveTabMonth({ month: m.month, year: m.year })}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div className={styles.agendaCarouselSection}>
        <button
          className={styles.agendaArrowButton}
          onClick={scrollLeft}
          aria-label="Défiler à gauche"
        >
          &#10094;
        </button>

        <div className={styles.agendaCarouselTrack} ref={carouselRef}>
          {filteredConferences.length > 0 ? (
            filteredConferences.map((conf) => (
              <ConferenceItem key={conf.id} title={conf.title} />
            ))
          ) : (
            <p className={styles.agendaEmptyMessage}>
              Aucune conférence prévue pour ce mois.
            </p>
          )}
        </div>

        <button
          className={styles.agendaArrowButton}
          onClick={scrollRight}
          aria-label="Défiler à droite"
        >
          &#10095;
        </button>
      </div>
    </div>
  );
}
