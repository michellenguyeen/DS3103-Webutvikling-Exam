import { useContext } from "react";
import { AthleteContext } from "../../contexts/AthleteContext";
import { FinanceContext } from "../../contexts/FinanceContext";
import { type IFinanceContext } from "../../interfaces/IFinanceContext";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";

const FinanceOverview = () => {
  const { finance } = useContext(FinanceContext) as IFinanceContext;
  const { getAthleteQuantity } = useContext(AthleteContext) as IAthleteContext;

  if (finance == null) {
    return <p>Something went wrong...</p>;
  } else {
    return (
      <section className="text-center pt-8 font-bold text-white bg-black">
        <h3 className="text-4xl pb-5">FINANCE OVERVIEW</h3>
        <p className="text-xl">Your wallet: {finance.moneyLeft} NOK</p>
        <p className="text-xl">Athletes purchased: {getAthleteQuantity()}</p>
        <p className="text-xl">Total spending: {finance.moneySpent} NOK</p>
      </section>
    );
  }
};

export default FinanceOverview;
