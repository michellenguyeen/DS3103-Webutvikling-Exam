const HomePage = () => {
  return (
    <>
      <header className="flex flex-col items-center justify-center min-h-screen bg-purple-900 px-4">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white text-center"
          style={{
            fontFamily: "Bangers",
            textShadow: "0 0 30px rgba(0, 0, 0, 1)",
          }}
        >
          WELCOME TO SPORTSWORLD <br /> BASKETBALL 2025
        </h1>
        <h2 className="text-base sm:text-lg md:text-xl text-white text-center mt-6 md:mt-10 max-w-2xl">
          Manage your athletes and finances effortlessly with our platform
        </h2>
      </header>
    </>
  );
};

export default HomePage;
