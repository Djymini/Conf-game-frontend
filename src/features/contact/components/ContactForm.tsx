import { PrimaryButton } from "@/common/components/buttons/primary-button/PrimaryButton";
import styles from "./ContactForm.module.css";

export function ContactForm() {
  const handleSubmit = () => console.log("Contact : ");
  return (
    <section className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Nous contacter</h1>
      <div className={styles.formCard}>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="username">Nom d&apos;utilisateur</label>
            <input
              type="text"
              id="username"
              className={styles.inputField}
              placeholder="Nom"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="id-email"
              className={styles.inputField}
              placeholder="Value"
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              className={styles.textareaField}
              placeholder="Value"
              required
            ></textarea>
          </div>
          <PrimaryButton type="submit" label="Soumettre" outlined={false} />
        </form>
      </div>
    </section>
  );
}
