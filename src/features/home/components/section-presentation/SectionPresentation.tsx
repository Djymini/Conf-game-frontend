import styles from "./SectionPresentation.module.css";

//TODO: Change with the true image en svg
export function SectionPresentation() {
  const items: { name: string; image: string }[] = [
    { name: "Créer", image: "/public/images/image_placeholder.webp" },
    { name: "Partager", image: "/public/images/image_placeholder.webp" },
    { name: "Regarder", image: "/public/images/image_placeholder.webp" },
    { name: "Jouer", image: "/public/images/image_placeholder.webp" },
  ];
  return (
    <section className={styles.sectionPresentation}>
      <div className={styles.sectionPresentationContent}>
        {items.map((item) => (
          <div key={item.name} className={styles.sectionPresentationItem}>
            <h3>{item.name}</h3>
            <img
              className={styles.sectionPresentationImage}
              src={item.image}
              alt={"image de " + item.name}
            />
          </div>
        ))}
      </div>
      <p className={styles.sectionPresentationText}>
        Conf Game est une application de watch party de conference de jeux
        vidéo. Vous allez pouvoir créer vos session les partager à vos amis ou
        communiquer, regarder et jouer/interagir en même temps.
      </p>
    </section>
  );
}
