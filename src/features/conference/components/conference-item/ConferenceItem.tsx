import styles from "./ConferenceItem.module.css";

interface ConferenceItemProps {
  title: string;
}

export function ConferenceItem({ title }: ConferenceItemProps) {
  return (
    <div
      className={styles.confItem}
      style={{
        width: "75vw",
        maxWidth: "250px",
        minWidth: "200px",
        flexShrink: 0,
        scrollSnapAlign: "start",
      }}
    >
      <img
        className={styles.confItemImage}
        src="/public/images/image_placeholder.webp"
        alt="miniature de conference"
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
          borderRadius: "16px",
        }}
        onClick={() => console.log("Acceder aux détails")}
      />
      <p
        className={styles.confItemTitle}
        style={{ marginTop: "10px", fontWeight: "bold" }}
      >
        {title}
      </p>
    </div>
  );
}
