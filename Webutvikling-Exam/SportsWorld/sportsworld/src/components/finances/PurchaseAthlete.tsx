import { useContext, useState } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";
import type { IFinance } from "../../interfaces/IFinance";
import { type IFinanceContext } from "../../interfaces/IFinanceContext";
import { FinanceContext } from "../../contexts/FinanceContext";
import StatusMessage from "../shared/StatusMessage";

const PurchaseAthlete = ({ athlete }: { athlete: IAthlete }) => {
  const { editAthlete } = useContext(AthleteContext) as IAthleteContext;
  const { updateFinance, finance } = useContext(
    FinanceContext
  ) as IFinanceContext;

  const [statusMessage, setStatusMessage] = useState<string>("");

  const handlePurchase = async () => {
    if (finance != null && finance.moneyLeft >= athlete.price) {
      const updatedAthlete: IAthlete = {
        id: athlete.id,
        name: athlete.name,
        gender: athlete.gender,
        price: athlete.price,
        image: athlete.image,
        purchaseStatus: true,
      };

      const response = await editAthlete(updatedAthlete);
      if (!response.success) {
        setStatusMessage("athlete update failed");
      }

      const updatedFinance: IFinance = {
        id: finance.id,
        moneyLeft: finance.moneyLeft - athlete.price,
        moneySpent: finance.moneySpent + athlete.price,
        numberOfPurchases: finance.numberOfPurchases + 1,
      };

      const financeResponse = await updateFinance(updatedFinance);
      if (financeResponse.success) {
        setStatusMessage("Purchase successful");
      } else {
        setStatusMessage("finance update failed");
      }
    } else {
      setStatusMessage("Purchase failed");
    }

    setTimeout(() => {
      setStatusMessage("");
    }, 3000);
  };

  return (
    <>
      <div className="p-4 flex justify-center">
        <button
          className="bg-white text-black text-sm font-semibold px-6 py-2 rounded-full hover:bg-yellow-300 hover:text-black cursor-pointer"
          onClick={handlePurchase}
        >
          PURCHASE
        </button>
      </div>
      <div>
        <StatusMessage message={statusMessage} />
      </div>
    </>
  );
};

export default PurchaseAthlete;
