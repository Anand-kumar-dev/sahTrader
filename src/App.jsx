import About from "./compnents/About"
import Contact from "./compnents/Contact"
import ProgramHighlight from "./compnents/Dukan"
import Home from "./compnents/Home"
import Navbar from "./compnents/Navbar"
import ProductSlider from "./compnents/Product"


function App() {

  return (
    <>
     <div className="text-blue-700 bg-black w-screen h-screen">

  <nav className="flex flex-col md:flex-row md:gap-20 gap-5 text-white font-mono items-center md:items-start">
    <div className="w-full md:w-auto flex justify-center md:justify-start">
      <Navbar />
    </div>
  </nav>
       <main>
        <Home />
       </main>
       <ProductSlider />
       <ProgramHighlight />
      <About />
      <Contact />
     </div>
    </>
  )
}

export default App
