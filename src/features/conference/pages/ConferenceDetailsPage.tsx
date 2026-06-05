import React from "react";
import { ConferenceBanner } from "../components/conference-banner/ConferenceBanner";
import { ConferenceInformations } from "../components/conference-informations/ConferenceInformations";

interface Conference {
  title: string;
  organizer: string;
  date: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

interface ConferenceDetailsPageProps {
  conference?: Conference;
  isLoggedIn?: boolean;
}

export function ConferenceDetailsPage({
  conference,
  isLoggedIn = false,
}: ConferenceDetailsPageProps) {
  const defaultConference: Conference = {
    title: "Wholesome Snack 2025",
    organizer: "Wholesome Games",
    date: "25/05/2025",
    imageUrl: "/public/images/image_placeholder.webp",
    description:
      "Conf Game est une application de watch party de conférence de jeux vidéo. Découvrez les dernières pépites indépendantes et les titres les plus chaleureux de l'année. Créez votre session, partagez-la avec vos amis et commentez en direct !",
    tags: ["Indie", "Cozy Games", "Conférence", "Watch Party"],
  };

  console.log(conference);

  return (
    <main>
      <ConferenceBanner data={defaultConference} />
      <ConferenceInformations
        data={defaultConference}
        isLoggedIn={isLoggedIn}
      />
    </main>
  );
}
