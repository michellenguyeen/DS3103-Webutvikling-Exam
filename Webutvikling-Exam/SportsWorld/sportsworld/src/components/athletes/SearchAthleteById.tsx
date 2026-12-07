import { useContext, useRef, useState, type FormEvent } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { AthleteContext } from "../../contexts/AthleteContext";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import AdministerAthleteItem from "./AdministerAthleteItem";
import StatusMessage from "../shared/StatusMessage";

const SearchAthleteById = () => {
  const { getAthleteById } = useContext(AthleteContext) as IAthleteContext;

  const [athlete, setAthlete] = useState<IAthlete | null>(null);
  const idInput = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const searchAthleteById = async (e: FormEvent) => {
    e.preventDefault();
    if (idInput.current && idInput.current.value.trim() != "") {
      const idParsed = Number(idInput.current.value);

      if (!isNaN(idParsed)) {
        const response = await getAthleteById(idParsed);

        if (response) {
          setAthlete(response);
        } else {
          setAthlete(null);
          setStatusMessage("Found none matching ID: " + idParsed);
        }
      } else {
        setStatusMessage("ID must be a number!");
      }
      idInput.current.value = "";
    }

    setTimeout(() => {
      setStatusMessage("");
    }, 5000);
  };

  return (
    <>
      <section className="flex justify-center">
        <form
          onSubmit={searchAthleteById}
          className="flex flex-col sm:flex-row sm:items-center gap-3"
        >
          <label className="text-white font-semibold w-40 text-right">
            SEARCH BY ID
          </label>
          <input
            ref={idInput}
            className="p-2 bg-white rounded-lg w-50"
            type="text"
          />
          <button
            className="px-6 py-2 rounded-full text-white bg-black hover:bg-yellow-300 hover:text-black cursor-pointer"
            type="submit"
          >
            SEARCH
          </button>
        </form>
      </section>
      <section className="flex flex-col items-center px-20 py-4 mb-4 mt-4">
        <StatusMessage message={statusMessage} />
        {athlete ? <AdministerAthleteItem athlete={athlete} /> : null}
      </section>
    </>
  );
};

export default SearchAthleteById;
