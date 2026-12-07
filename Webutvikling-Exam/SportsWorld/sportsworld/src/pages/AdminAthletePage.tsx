import AthleteList from "../components/athletes/AthleteList";
import SearchAthleteById from "../components/athletes/SearchAthleteById";
import SearchAthleteByName from "../components/athletes/SearchAthleteByName";

const AdminAthletePage = () => {
  return (
    <div className="bg-purple-900">
      <header className="pt-10">
        <SearchAthleteById />
        <SearchAthleteByName />
      </header>
      <section>
        <AthleteList />
      </section>
    </div>
  );
};

export default AdminAthletePage;
