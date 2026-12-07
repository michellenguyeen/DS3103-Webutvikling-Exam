import type { IAthlete } from "../../interfaces/IAthlete";
import PurchaseAthlete from "./PurchaseAthlete";

const PurchaseAthleteItem = ({ athlete }: { athlete: IAthlete }) => {
  return (
    <article className="text-center rounded-lg p-5 bg-black border-4 border-yellow-300">
      <h3 className="text-white font-bold mb-3 text-xl">{athlete.name}</h3>
      <div className="w-full h-60 overflow-hidden rounded-lg mb-4">
        <img
          className="w-full h-full object-cover"
          src={`http://localhost:5031/images/${athlete.image}`}
          alt={`Photo of ${athlete.name}`}
        />
      </div>
      <p className="text-white">Gender: {athlete.gender}</p>
      <p className="font-bold text-yellow-300">{athlete.price} NOK</p>
      <PurchaseAthlete athlete={athlete} />
    </article>
  );
};

export default PurchaseAthleteItem;
