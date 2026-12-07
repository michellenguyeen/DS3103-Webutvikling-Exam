import { useContext } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { AthleteContext } from "../../contexts/AthleteContext";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";

const DeleteAthlete = ({ athlete }: { athlete: IAthlete }) => {
  const { deleteAthlete } = useContext(AthleteContext) as IAthleteContext;

  const handleDelete = async () => {
    if (athlete.id != undefined) {
      const response = await deleteAthlete(athlete.id);
    }
  };

  return (
    <>
      <button
        className="bg-white text-black text-sm font-semibold px-6 py-2 rounded-full hover:bg-yellow-300 hover:text-black cursor-pointer"
        onClick={handleDelete}
      >
        DELETE
      </button>
    </>
  );
};

export default DeleteAthlete;
