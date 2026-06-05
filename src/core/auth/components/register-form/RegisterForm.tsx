import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import styles from "./RegisterForm.module.css";
import { Link } from "react-router";

export function RegisterForm() {
  const handleSubmit = () => console.log("Register : ");
  return (
    <section className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>S&apos;inscrire</h1>
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="reg-username">Nom d&apos;utilisateur</label>
            <input
              type="text"
              id="reg-username"
              className={styles.inputField}
              placeholder="Nom"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="reg-password">Mot de passe</label>
            <input
              type="password"
              id="reg-password"
              className={styles.inputField}
              placeholder="Value"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="reg-confirm">Confirmation de mot de passe</label>
            <input
              type="password"
              id="reg-confirm"
              className={styles.inputField}
              placeholder="Value"
              required
            />
          </div>
          <div className={styles.formOptions}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                className={styles.checkboxInput}
                required
              />
              <span>Accepter les conditions</span>
              <Link className={styles.formFooterLink} to="/cgu">
                générales d&apos;utilisation
              </Link>
            </label>
          </div>
          <PrimaryButton type="submit" label="S'inscrire" outlined={false} />
        </form>
        <div className={styles.formFooter}>
          Déjà un compte ?{" "}
          <Link className={styles.formFooterLink} to="/login">
            Se connecter
          </Link>
        </div>
      </div>
    </section>
  );
}
