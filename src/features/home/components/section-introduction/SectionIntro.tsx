import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import { useNavigate } from "react-router";
import styles from "./SectionIntro.module.css";

export function SectionIntro() {
  const navigate = useNavigate();
  return (
    <section className={styles.sectionIntro}>
      <div className={styles.sectionIntroContent}>
        <h1 className={styles.sectionIntroTitle}>Conf Game</h1>
        <p className={styles.sectionIntroDescription}>
          La plateforme événementielle dédiée aux passionnés de gaming. Regardez
          des conferences de manière ludique avec vos proches.
        </p>
        <PrimaryButton
          label="Commencer"
          outlined={false}
          action={() => navigate("/register")}
        />
      </div>
      <img
        className={styles.sectionIntroImage}
        src="/public/images/image_placeholder.webp"
        alt="image de presentation"
      />
    </section>
  );
}
