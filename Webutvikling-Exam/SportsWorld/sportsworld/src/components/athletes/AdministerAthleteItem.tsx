import type { IAthlete } from "../../interfaces/IAthlete";
import EditAthlete from "./EditAthlete";
import DeleteAthlete from "./DeleteAthlete";

const AdministerAthleteItem = ({ athlete }: { athlete: IAthlete }) => {
  return (
    <article className="text-center rounded-lg p-5 bg-black border-4 border-yellow-300">
      <h3 className="text-white font-bold mb-3 text-xl">
        {athlete.name} ({athlete.id})
      </h3>
      <div className="w-full h-60 overflow-hidden rounded-lg mb-4">
        <img
          className="w-full h-full object-cover"
          src={`http://localhost:5031/images/${athlete.image}`}
          alt={`Photo of ${athlete.name}`}
        />
      </div>
      <p className="text-white">Gender: {athlete.gender}</p>
      <p className="font-bold text-yellow-300">{athlete.price} NOK</p>
      <p className="text-white">
        {athlete.purchaseStatus ? "Purchased" : "Not purchased"}
      </p>
      <div>
        <EditAthlete athlete={athlete} />
        <DeleteAthlete athlete={athlete} />
      </div>
    </article>
  );
};

export default AdministerAthleteItem;
