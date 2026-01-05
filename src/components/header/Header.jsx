import  S from "./header.module.scss"
import logo from "../../assets/logo.png"
import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header>
      <div className={S.boxLogo}> 
        <img src={logo} alt="Logo Site coração verde" />
        <p>Médicos & Dentistas</p>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/voluntario">Seja um Voluntário</Link>
      </nav>
    </header>
  )
}

export default Header
