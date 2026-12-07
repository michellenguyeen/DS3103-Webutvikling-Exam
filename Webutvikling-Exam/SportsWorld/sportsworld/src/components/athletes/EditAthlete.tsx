import { useState, useContext } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";
import StatusMessage from "../shared/StatusMessage";

const EditAthlete = ({ athlete }: { athlete: IAthlete }) => {
  const { editAthlete } = useContext(AthleteContext) as IAthleteContext;
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(athlete.name);
  const [gender, setGender] = useState(athlete.gender);
  const [price, setPrice] = useState(athlete.price);
  const [purchaseStatus, setPurchaseStatus] = useState(athlete.purchaseStatus);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const handleSave = async () => {
    if (name.trim() != "" && gender.trim() != "" && price > 0) {
      const editedAthlete: IAthlete = {
        id: athlete.id,
        name,
        gender,
        price,
        image: athlete.image,
        purchaseStatus,
      };

      const response = await editAthlete(editedAthlete);
      if (response.success) {
        setStatusMessage("Changes saved");
      }
    } else {
      setStatusMessage("Ops! You must fill in all fields!");
    }

    setTimeout(() => {
      setStatusMessage("");
    }, 6000);
  };

  return (
    <div>
      {!isEditing ? (
        <button
          className="bg-white text-black text-sm font-semibold m-4 px-8 py-2 rounded-full hover:bg-yellow-300 hover:text-black cursor-pointer"
          onClick={() => setIsEditing(true)}
        >
          EDIT
        </button>
      ) : (
        <section className="bg-white rounded-lg p-8 max-w-md w-full">
          <h3 className="text-black font-semibold text-xl mb-4 text-center">
            Edit athlete
          </h3>

          <div className="space-y-2">
            <div>
              <label className="text-black font-semibold">NAME:</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2 border-2 rounded-lg text-black"
              />
            </div>

            <div>
              <label className="text-black font-semibold">GENDER:</label>
              <input
                type="text"
                value={gender}
                onChange={e => setGender(e.target.value)}
                className="w-full px-4 py-2 border-2 rounded-lg text-black"
              />
            </div>

            <div>
              <label className="text-black font-semibold">PRICE:</label>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                className="w-full px-4 py-2 border-2 rounded-lg text-black"
              />
            </div>

            <div>
              <label className="text-black font-semibold">STATUS:</label>
              <select
                value={purchaseStatus.toString()}
                onChange={e => setPurchaseStatus(e.target.value === "true")}
                className="w-full px-4 py-2 border-2 rounded-lg text-black"
              >
                <option value="true">Purchased</option>
                <option value="false">Not Purchased</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              className="flex-1 bg-purple-800 text-white font-semibold px-6 py-2 rounded-full hover:bg-yellow-300 hover:text-black cursor-pointer"
              onClick={handleSave}
            >
              SAVE
            </button>
            <button
              className="flex-1 bg-purple-800 text-white font-semibold px-6 py-2 rounded-full hover:bg-yellow-300 hover:text-black cursor-pointer"
              onClick={() => setIsEditing(false)}
            >
              CLOSE
            </button>
          </div>
        </section>
      )}
      <StatusMessage message={statusMessage} />
    </div>
  );
};

export default EditAthlete;
