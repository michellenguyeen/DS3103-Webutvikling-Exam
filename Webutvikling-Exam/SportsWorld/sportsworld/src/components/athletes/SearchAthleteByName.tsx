import { useContext, useRef, useState, type FormEvent } from "react";
import type { IAthlete } from "../../interfaces/IAthlete";
import { AthleteContext } from "../../contexts/AthleteContext";
import { type IAthleteContext } from "../../interfaces/IAthleteContext";
import AdministerAthleteItem from "./AdministerAthleteItem";
import StatusMessage from "../shared/StatusMessage";

const SearchAthleteByName = () => {
  const { getAthletesByName } = useContext(AthleteContext) as IAthleteContext;

  const [athletes, setAthletes] = useState<IAthlete[]>([]);
  const nameInput = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const getAthleteByName = async (e: FormEvent) => {
    e.preventDefault();
    if (nameInput.current && nameInput.current.value.trim() != "") {
      const userInput = nameInput.current.value.trim();

      const response = await getAthletesByName(userInput);

      if (response && response.length > 0) {
        setAthletes(response);
        setStatusMessage(
          `Found ${response.length} matches that contains the search "${userInput}"`
        );
      } else {
        setAthletes([]);
        setStatusMessage("Found none matching name: " + userInput);
      }

      nameInput.current.value = "";
    }
    setTimeout(() => {
      setStatusMessage("");
    }, 5000);
  };
  const getAthleteJSX = () => {
    const athleteJSX = athletes.map((athlete, index) => {
      return (
        <AdministerAthleteItem key={"athlete" + index} athlete={athlete} />
      );
    });
    return athleteJSX;
  };

  return (
    <>
      <section className="flex justify-center mb-4 ">
        <form
          onSubmit={getAthleteByName}
          className="flex flex-col sm:flex-row sm:items-center gap-3"
        >
          <label className="text-white font-semibold w-40 text-right">
            SEARCH BY NAME
          </label>
          <input
            ref={nameInput}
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
      <section className="flex flex-col items-center px-20 p-4">
        <StatusMessage message={statusMessage} />
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {getAthleteJSX()}
        </section>
        <hr className="w-5/6 mx-auto border border-yellow-300 mt-8" />
      </section>
    </>
  );
};

export default SearchAthleteByName;
