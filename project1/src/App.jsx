import Navbar from "./component/Navbar.jsx";
import Hero from "./component/Hero.jsx";
import Stats from "./component/Stats.jsx";
import Advantages from "./component/Advantages";
import GrowthSection from "./component/GrowthSection";
import Collaboration from "./component/Collaboration";
import Footer from "./component/Footer";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Stats />
      <Advantages />
      <GrowthSection />
      <Collaboration />
      <Footer />
    </div>
  );
  
}

export default App;
