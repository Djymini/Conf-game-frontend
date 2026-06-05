import { LinkButton } from "@/common/components/buttons/link-button/LinkButton";
import { LogoAlt } from "@/common/components/logo/logo-alt/LogoAlt";
import { Link } from "react-router";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full text-neutral-300 border-t border-neutral-800 bg-neutral-200 dark:bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-neutral-950 dark:text-neutral-50 font-bold text-2xl font-bold">
            <LogoAlt />
            <h3>Conf Game</h3>
          </div>
          <p className="text-sm text-neutral-900 dark:text-neutral-100 max-w-sm leading-relaxed">
            La plateforme événementielle dédiée aux passionnés de gaming.
          </p>
          <div
            className="flex gap-4 mt-2 text-neutral-800 dark:text-neutral-200"
            id="social"
          >
            <a
              href="#"
              className="text-neutral-800 dark:text-neutral-200hover:text-primary-400 transition-colors"
            >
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
          <p className="text-neutral-950 dark:text-neutral-50 font-bold text-sm tracking-wider uppercase">
            Navigation
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <LinkButton label="Accueil" link="/" size="sm" />
            </li>
            <li>
              <LinkButton label="Conférences" link="/conferences" size="sm" />
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-neutral-950 dark:text-neutral-50 font-bold text-sm tracking-wider uppercase">
            Communauté
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <LinkButton label="S'inscrire" link="/register" size="sm" />
            </li>
            <li>
              <LinkButton label="FAQ" link="/" size="sm" />
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-neutral-950 dark:text-neutral-50 font-bold text-sm tracking-wider uppercase">
            Contact
          </p>
          <ul className="flex flex-col gap-2 text-sm text-neutral-900 dark:text-neutral-100">
            <li className="flex items-center gap-2">
              <i className="pi pi-envelope text-neutral-900 dark:text-neutral-100"></i>
              <span className="hover:text-neutral-200 cursor-pointer">
                contact@confgame.com
              </span>
            </li>
            <li className="flex items-center gap-2">
              <i className="pi pi-map-marker text-neutral-900 dark:text-neutral-100"></i>
              <span>Tours, France</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full border-t border-neutral-100 bg-neutral-50 dark:border-neutral-900 dark:bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-800 dark:text-neutral-200">
          <div>&copy; {currentYear} ConfGame. Tous droits réservés.</div>
          <div className="flex gap-6 items-center">
            <Link
              className="hover:text-neutral-300 transition-colors"
              to="/legal"
            >
              Mentions légales
            </Link>
            <Link
              className="hover:text-neutral-300 transition-colors"
              to="/privacy"
            >
              Confidentialité
            </Link>
            <Link className="hover:text-neutral-300 transition-colors" to="/">
              CGU / CGV
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
