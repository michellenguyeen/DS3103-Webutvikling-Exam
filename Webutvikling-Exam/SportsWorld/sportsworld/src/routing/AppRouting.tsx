import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  HomePage,
  AdminAthletePage,
  AthleteRegisterPage,
  FinancesPage,
} from "../pages";
import PageHeader from "../components/shared/PageHeader";
import PageFooter from "../components/shared/PageFooter";

const AppRouting = () => {
  return (
    <BrowserRouter>
      <PageHeader />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="admin" element={<AdminAthletePage />} />
          <Route path="register" element={<AthleteRegisterPage />} />
          <Route path="finances" element={<FinancesPage />} />
        </Routes>
      </main>

      <PageFooter />
    </BrowserRouter>
  );
};

export default AppRouting;
