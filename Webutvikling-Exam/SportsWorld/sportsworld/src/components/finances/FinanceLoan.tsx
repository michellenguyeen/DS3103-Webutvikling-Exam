import { useState, useContext, useRef, type FormEvent } from "react";
import type { IFinance } from "../../interfaces/IFinance";
import { type IFinanceContext } from "../../interfaces/IFinanceContext";
import { FinanceContext } from "../../contexts/FinanceContext";
import StatusMessage from "../shared/StatusMessage";

const FinanceLoan = () => {
  const { updateFinance, finance } = useContext(
    FinanceContext
  ) as IFinanceContext;

  const userInput = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const handleAddMoney = async (e: FormEvent) => {
    e.preventDefault();
    if (userInput.current && userInput.current.value.trim() != "") {
      const userInputParsed = Number(userInput.current.value);

      if (!isNaN(userInputParsed)) {
        if (finance != null) {
          if (userInputParsed > 0) {
            const updatedAmount: IFinance = {
              id: finance.id,
              moneyLeft: finance.moneyLeft + userInputParsed,
              numberOfPurchases: finance.numberOfPurchases,
              moneySpent: finance.moneySpent,
            };
            const response = await updateFinance(updatedAmount);

            if (response.success) {
              setStatusMessage("Transaction was successful!");
            }
          } else {
            setStatusMessage("Amount must be higher than 0!");
          }
        } else {
          setStatusMessage("Something went wrong, finance is null");
        }
      } else {
        setStatusMessage("Value must be numbers only!");
      }
      userInput.current.value = "";
    }
  };

  setTimeout(() => {
    setStatusMessage("");
  }, 6000);

  return (
    <section>
      <div className="flex justify-center items-center bg-black">
        <form
          onSubmit={handleAddMoney}
          className="grid grid-cols-1 md:grid-cols-[auto_auto_auto] gap-4 md:gap-0 place-items-center md:items-center"
        >
          <label className="text-white font-semibold text-center mt-8 md:text-left md:my-8">
            AMOUNT OF LOAN:
          </label>
          <input
            className="md:mx-4 md:my-8 p-2 bg-white rounded-lg w-full md:w-auto"
            type="text"
            ref={userInput}
          />
          <button
            className="px-6 py-2 rounded-full text-black font-bold bg-white hover:bg-yellow-300 hover:text-black cursor-pointer md:my-8"
            type="submit"
          >
            LOAN MONEY
          </button>
        </form>
      </div>

      <div className="text-center pb-8 bg-black">
        <StatusMessage message={statusMessage} />
      </div>
    </section>
  );
};

export default FinanceLoan;
