import { LinkButton } from "@/common/components/buttons/link-button/LinkButton";
import { LogoAlt } from "@/common/components/logo/logo-alt/LogoAlt";
import React from "react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-neutral-950 text-neutral-300 border-t border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-white font-bold text-2xl">
            <LogoAlt />
            <span>ConfGame</span>
          </div>
          <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
            La plateforme événementielle dédiée aux passionnés de gaming.
            Regardez des conferences de manière ludique avec vos proches.
          </p>
          <div className="flex gap-4 mt-2" id="social">
            <a href="#" className="hover:text-primary-400 transition-colors">
              <i className="pi pi-twitter text-lg"></i>
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              <i className="pi pi-discord text-lg"></i>
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              <i className="pi pi-linkedin text-lg"></i>
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              <i className="pi pi-github text-lg"></i>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase">
            Navigation
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <LinkButton label="Accueil" link="/home" size="sm" />
            </li>
            <li>
              <LinkButton label="Conférences" link="/conferences" size="sm" />
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase">
            Communauté
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <LinkButton label="S'inscrire" link="/speakers/apply" size="sm" />
            </li>
            <li>
              <LinkButton label="FAQ" link="/faq" size="sm" />
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase">
            Contact
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-neutral-400">
            <li className="flex items-center gap-2">
              <i className="pi pi-envelope text-neutral-500"></i>
              <span className="hover:text-neutral-200 cursor-pointer">
                contact@confgame.com
              </span>
            </li>
            <li className="flex items-center gap-2">
              <i className="pi pi-map-marker text-neutral-500"></i>
              <span>Tours, France</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full border-t border-neutral-900 bg-neutral-950/50">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <div>&copy; {currentYear} ConfGame. Tous droits réservés.</div>
          <div className="flex gap-6 items-center">
            <a
              href="/legal"
              className="hover:text-neutral-300 transition-colors"
            >
              Mentions légales
            </a>
            <a
              href="/privacy"
              className="hover:text-neutral-300 transition-colors"
            >
              Confidentialité
            </a>
            <a
              href="/terms"
              className="hover:text-neutral-300 transition-colors"
            >
              CGU / CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
