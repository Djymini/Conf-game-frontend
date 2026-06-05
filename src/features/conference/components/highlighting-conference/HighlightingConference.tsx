import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import styles from "./HighlightingConference.module.css";

export function HighlightingConference() {
  return (
    <section className={styles.highlightingSection}>
      <div className={styles.highlightingConference}>
        <img
          className={styles.highlightingImage}
          src="/public/images/image_placeholder.webp"
          alt="image de conference mise en avant"
          onClick={() => console.log("Acceder aux détails")}
        />
        <div className={styles.backgroundConfInfo}>
          <div className="conf-info">
            <h2>Title</h2>
            <p>01/01/1995</p>
            <PrimaryButton
              label="Voir détail"
              outlined={false}
              action={() => console.log("Acceder aux détails")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
