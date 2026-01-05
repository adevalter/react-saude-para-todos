import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./globalStyler.scss"
import SejaVoluntario from "./page/sejaVoluntario/SejaVoluntario"
import Header from "./components/header/Header"
import Home from "./page/home/Home"


function App() {
  

  return (
    <>
     <BrowserRouter>
     <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/voluntario" element={<SejaVoluntario />} />
      </Routes>
     </BrowserRouter>
     
    </>
  )
}

export default App
