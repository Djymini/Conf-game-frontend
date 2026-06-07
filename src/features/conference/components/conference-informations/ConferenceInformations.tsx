import styles from "./ConferenceInformations.module.css";

interface Conference {
  title: string;
  organizer: string;
  date: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

interface ConferenceInformationsPageProps {
  data: Conference;
  isLoggedIn: boolean;
}

export function ConferenceInformations({
  data,
  isLoggedIn,
}: ConferenceInformationsPageProps) {
  return (
    <div className={styles.detailsContainer}>
      <div className={styles.metaRow}>
        <time className={styles.dateText}>📅 {data.date}</time>
      </div>

      <h1 className={styles.title}>{data.title}</h1>

      <p className={styles.description}>{data.description}</p>

      <div className={styles.tagsContainer}>
        {data.tags.map((tag, index) => (
          <span key={index} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className={styles.actionsContainer}>
        {isLoggedIn ? (
          <button className={styles.primaryButton}>
            ➕ Ajouter à ma liste de visionnage
          </button>
        ) : (
          <p className={styles.loginNotice}>
            💡{" "}
            <em>Connectez-vous pour ajouter cette conférence à votre liste.</em>
          </p>
        )}
        <button className={styles.secondaryButton}>Regarder maintenant</button>
      </div>
    </div>
  );
}
