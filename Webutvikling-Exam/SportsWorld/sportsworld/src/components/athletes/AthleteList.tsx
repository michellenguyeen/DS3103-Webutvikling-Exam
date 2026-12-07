import { useContext } from "react";
import AdministerAthleteItem from "./AdministerAthleteItem";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";

const AthleteList = () => {
  const { athletes } = useContext(AthleteContext) as IAthleteContext;

  const getAthleteJSX = () => {
    const athleteJSX = athletes.map((athlete, index) => {
      return (
        <AdministerAthleteItem key={"athlete" + index} athlete={athlete} />
      );
    });
    return athleteJSX;
  };

  return (
    <section className="px-20 py-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white">
          LIST OF SPORTSWORLDS BASKETBALL PLAYERS
        </h2>
        <p className="text-yellow-300 mt-4">
          {athletes.length} athletes {/*{athletes.length !== 1 ? "s" : ""}*/}{" "}
          registered
        </p>
      </div>
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {getAthleteJSX()}
      </section>
    </section>
  );
};

export default AthleteList;
