import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import styles from "./LoginForm.module.css";
import { Link } from "react-router";

export function LoginForm() {
  const handleSubmit = () => console.log("Login : ");
  return (
    <section className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Connexion</h1>
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="login-username">Nom d&apos;utilisateur</label>
            <input
              type="text"
              id="login-username"
              className={styles.inputField}
              placeholder="Nom"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="login-password">Mot de passe</label>
            <input
              type="password"
              id="login-password"
              className={styles.inputField}
              placeholder="Value"
              required
            />
          </div>
          <div className={styles.formOptions}>
            <a href="#forgot" className={styles.inlineLink}>
              Forgot password?
            </a>
          </div>
          <PrimaryButton type="submit" label="Se connecter" outlined={false} />
        </form>
        <div className={styles.formFooter}>
          Pas encore de compte ?{" "}
          <Link className="link" to="/register">
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </section>
  );
}
