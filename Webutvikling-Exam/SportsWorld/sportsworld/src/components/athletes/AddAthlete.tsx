import { useContext, useRef, useState, type ChangeEvent } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import { AthleteContext } from "../../contexts/AthleteContext";
import StatusMessage from "../shared/StatusMessage";

const AddAthlete = () => {
  const [image, setImage] = useState<File | null>(null);
  const nameInput = useRef<HTMLInputElement | null>(null);
  const genderInput = useRef<HTMLSelectElement | null>(null);
  const priceInput = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;

    if (files != null) {
      setImage(files[0]);
    }
  };

  const { saveAthlete } = useContext(AthleteContext) as IAthleteContext;

  const handleSaveAthlete = async () => {
    if (
      nameInput.current &&
      nameInput.current.value.trim() != "" &&
      genderInput.current &&
      genderInput.current.value.trim() != "" &&
      priceInput.current &&
      priceInput.current.value.trim() != "" &&
      image != null
    ) {
      const newAthlete: IAthlete = {
        name: nameInput.current.value,
        gender: genderInput.current.value,
        price: Number(priceInput.current.value),
        image: image.name,
        purchaseStatus: false,
      };
      const response = await saveAthlete(newAthlete, image);
      if (response.success) {
        setStatusMessage("Athlete is registered!");
      }
    } else {
      setStatusMessage("Ops! You must fill in all fields!");
    }

    setTimeout(() => {
      setStatusMessage("");
    }, 6000);
  };

  return (
    <section className="gap-5 pt-8 pb-30 flex flex-col items-center">
      <div className="bg-yellow-300 p-5 rounded-lg max-w-md w-full flex items-center justify-center">
        <label className="text-black font-semibold w-20">NAME</label>
        <input
          ref={nameInput}
          className="border-2 rounded-lg ml-5 bg-white w-64 py-2 px-3"
          type="text"
        />
      </div>

      <div className="bg-yellow-300 p-5 rounded-lg max-w-md w-full flex items-center justify-center">
        <label className="text-black font-semibold w-20">GENDER</label>
        <select
          ref={genderInput}
          className="border-2 rounded-lg ml-5 bg-white w-64 py-2 px-3 cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            Select gender
          </option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="bg-yellow-300 p-5 rounded-lg max-w-md w-full flex items-center justify-center">
        <label className="text-black font-semibold w-20">PRICE</label>
        <input
          ref={priceInput}
          className="border-2 rounded-lg ml-5 bg-white w-64 py-2 px-3"
          type="text"
        />
      </div>

      <div className="bg-yellow-300 p-5 rounded-lg max-w-md w-full flex items-center justify-center">
        <label className="text-black font-semibold w-20">IMAGE</label>
        <input
          className="border-2 rounded-lg ml-5 bg-white w-64 py-2 px-3 cursor-pointer"
          onChange={changeHandler}
          type="file"
        />
      </div>

      <button
        onClick={handleSaveAthlete}
        className="text-black font-semibold border-2 rounded-full bg-white py-4 px-8 cursor-pointer flex justify-center hover:bg-yellow-300"
      >
        REGISTER NEW ATHLETE
      </button>

      <StatusMessage message={statusMessage} />
    </section>
  );
};

export default AddAthlete;
