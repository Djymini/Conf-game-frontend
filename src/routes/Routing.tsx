import { Route, Routes } from "react-router";
import { MainLayout } from "@/layouts/MainLayout";
import { HomePage } from "@/features/home/pages/HomePage";
import { ConferencePage } from "@/features/conference/pages/ConferencePage";
import { ContactPage } from "@/features/contact/pages/ContactPage";
import { LegalPage } from "@/features/legal/pages/LegalPage";
import { PrivacyPage } from "@/features/privacy/pages/Privacy";
import { LoginPage } from "@/core/auth/pages/LoginPage";
import { RegisterPage } from "@/core/auth/pages/RegisterPage";
import { NotFoundPage } from "@/core/error/pages/NotFoundPage";

export const Routing: React.FC = () => {
  return (
    <Routes>
      <Route element={<MainLayout authenticated={false} />}>
        <Route index element={<HomePage />} />
        <Route path="conferences" element={<ConferencePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="legal" element={<LegalPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
