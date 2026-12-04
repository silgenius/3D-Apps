import About from "../components/About";
import Hero from "../components/Hero";
import NavBar from "../components/NavBar";

function App() {
  return (
    <main className="relative w-screen min-h-screen overflow-hidden">
      <NavBar />
      <Hero />
      <About />
    </main>
  );
}

export default App;
