import AddAthlete from "../components/athletes/AddAthlete";

const AthleteRegisterPage = () => {
  return (
    <>
      <section className="pt-8 min-h-screen w-full bg-purple-900">
        <h3 className="text-3xl font-bold text-white p-4 text-center">
          REGISTER NEW ATHLETE
        </h3>
        <AddAthlete />
      </section>
    </>
  );
};

export default AthleteRegisterPage;
