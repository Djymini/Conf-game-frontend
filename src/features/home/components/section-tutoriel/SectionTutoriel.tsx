import styles from "./SectionTutoriel.module.css";
import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import { useNavigate } from "react-router";

export function SectionTutoriel() {
  const navigate = useNavigate();

  const steps = [
    { id: 1, text: "S'inscrire" },
    { id: 2, text: "Créer une session" },
    { id: 3, text: "Lancer la session" },
    { id: 4, text: "Regarder" },
  ];

  return (
    <section className={styles.sectionTutoriel}>
      <div className={styles.sectionTutorielAction}>
        <div className={styles.sectionTutorielActionImageContainer}>
          <img
            className={styles.sectionTutorielActionImage}
            src="/images/image_placeholder.webp"
            alt="Illustration des outils d'animation"
          />
        </div>
        <div className={styles.sectionTutorielActionContent}>
          <h2 className={styles["section-tutoriel-action-title"]}>
            Animer vos watch
          </h2>
          <p className={styles.sectionTutorielDescription}>
            Des outils sont mis à disposition pour animer vos watch party.
          </p>
        </div>
      </div>

      <div className={styles.sectionTutorielGuide}>
        <h2 className={styles.sectionTutorielGuideTitle}>
          Comment utiliser Conf Game ?
        </h2>

        <div className={styles.sectionTutorielGuideStepContainer}>
          {steps.map((step) => (
            <div key={step.id} className={styles.sectionTutorielGuideStepItem}>
              <span className={styles.sectionTutorielGuideStepNumber}>
                {step.id}
              </span>
              <span className={styles.sectionTutorielStepText}>
                {step.text}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.sectionTutorielButtonContainer}>
          <PrimaryButton
            label="Commencer"
            outlined={false}
            action={() => navigate("/register")}
          />
        </div>
      </div>
    </section>
  );
}
