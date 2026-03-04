import { useState , useEffect} from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Home from "./components/home";
import './App.css'

function App() {
   const [dark, setDark] = useState(false);
   useEffect(() => {
  if (dark) {
    document.documentElement.classList.add("dark", dark);
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [dark]);
  return (

    <> 
     <div className="min-h-screen bg-white text-black dark:bg-slate-900 dark:text-white"   
      style={{
    backgroundImage: dark
      ? "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)"
      : "radial-gradient(rgba(0, 0, 0, 0.13) 1px, transparent 1px)",
    backgroundSize: "22px 22px",
  }}
     >
      <Navbar dark={dark} setDark={setDark} />
       <div className="pt-24 px-6 md:px-16">
      <Routes>
       <Route path='/' element={<Home />}/>
       <Route path='/about' element={<About />}/>
       <Route path='/skills' element={<Skills />}/>
       <Route path='/projects'element={<Projects />}/>
       <Route path='/contact' element={<Contact />}/>
      </Routes>
      </div>
    </div>
  
    </>
  );
}
export default App;
