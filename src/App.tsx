import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Logos from './components/Logos';
import WhyWeExist from './components/WhyWeExist';
import BuiltToScale from './components/BuiltToScale';
import Companies from './components/Companies';

function App() {
  return (
    <div className="min-h-screen bg-background text-gray-900 font-sans selection:bg-gray-200">
      <div className="max-w-[1400px] mx-auto bg-white border-x border-gray-200 min-h-screen flex flex-col shadow-sm">
         <Navbar />
         <main className="flex-grow">
            <Hero />
            <Logos />
            <WhyWeExist />
            <BuiltToScale />
            <Companies />
         </main>
      </div>
    </div>
  );
}

export default App;
