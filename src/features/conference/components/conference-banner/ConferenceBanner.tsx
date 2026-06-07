import styles from "./ConferenceBanner.module.css";

interface Conference {
  title: string;
  organizer: string;
  date: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

interface ConferenceBannerProps {
  data: Conference;
  isLoggedIn?: boolean;
}

export function ConferenceBanner({
  data,
  isLoggedIn = true,
}: ConferenceBannerProps) {
  console.log(isLoggedIn);
  return (
    <div className={styles.visualContainer}>
      <img
        src={data.imageUrl}
        alt={`Bannière de ${data.title}`}
        className={styles.bannerImage}
      />
      <div className={styles.imageOverlay}>
        <span className={styles.organizerBadge}>{data.organizer}</span>
      </div>
    </div>
  );
}
