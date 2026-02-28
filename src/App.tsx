import Services  from "./components/Services";
import Contact from "./components/Contact";
import Home from "./components/Home";
import { BrowserRouter,Routes,Route } from "react-router-dom";
function App() {
  return (
    <>
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/Services" element={<Services/>}/>
          <Route path="/Contact" element={<Contact/>}/>
          <Route path="/Home" element={<Home/>}/>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
