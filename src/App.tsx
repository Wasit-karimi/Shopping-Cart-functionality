import { useThemeContext } from "./contexts/ThemeContext";


const App = () => {
  const { theme, toggleTheme } = useThemeContext();



  return (
    <main className="w-full h-dvh py-2">
      <div className="w-[95%] h-20 flex justify-center items-center shadow-md rounded-md mx-auto cursor-pointer hover:bg-slate-400 hover:text-white hover:shadow-2xl transition-all duration-200 relative">
        <h1 className="font-semibold tracking-wide">React + Typescript</h1>
        <button
          className="absolute  right-10 py-2 px-3 shadow-md rounded-md"
          onClick={toggleTheme}
        >
          {theme === "dark" ? "light" : "dark"}
        </button>
      </div>
      <div className="m-5">
       
      </div>
    </main>
  );
};

export default App;
