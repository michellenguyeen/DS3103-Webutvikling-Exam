import AthletesForPurchaseList from "../components/finances/AthletesForPurchaseList";
import FinanceOverview from "../components/finances/FinanceOverview";
import FinanceLoan from "../components/finances/FinanceLoan";
const FinancesPage = () => {
  return (
    <div className="bg-purple-900">
      <FinanceOverview />
      <FinanceLoan />
      <AthletesForPurchaseList />
    </div>
  );
};

export default FinancesPage;
