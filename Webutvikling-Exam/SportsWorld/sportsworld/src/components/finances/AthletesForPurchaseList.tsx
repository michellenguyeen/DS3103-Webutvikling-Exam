import { useContext } from "react";
import PurchaseAthleteItem from "./PurchaseAthleteItem";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";

const AthletesForPurchaseList = () => {
  const { getAthletesForPurchase } = useContext(
    AthleteContext
  ) as IAthleteContext;

  const filteredAthletes = getAthletesForPurchase();

  const getFilteredAthletesJSX = () => {
    const filteredAthletesJSX = filteredAthletes.map((athlete, index) => {
      return <PurchaseAthleteItem key={"athlete" + index} athlete={athlete} />;
    });
    return filteredAthletesJSX;
  };

  return (
    <section className="px-20 py-15">
      <div className="text-center mb-8">
        <h2 className="text-4xl pb-10 font-bold text-white">
          BASKETBALL PLAYERS AVAILABLE FOR PURCHASE
        </h2>
      </div>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getFilteredAthletesJSX()}
      </section>
    </section>
  );
};

export default AthletesForPurchaseList;
