import Medico from "../../assets/medico.png";
import Saude from "../../assets/saude.png";
import S from "./hero.module.scss";
import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section className={S.hero}>
      <div className={S.content}>
        <div>
          <img src={Saude} alt="Saude" />
        </div>

        <h1>Saúde e cuidado sem barreiras</h1>
        <p className={S.description}>
          Um projeto dedicado a oferecer atendimento médico e odontológico
          gratuito para pessoas que mais precisam na nossa comunidade.
        </p>
        <div className={S.actions}>
          <Link to="/voluntario">Quero ser um voluntário</Link>
          <a href="#">Como Ajudar</a>
        </div>
      </div>
      <div className={S.imageMedico}>
        <img src={Medico} alt="Imagem de um médico volutário" />
      </div>
    </section>
  );
};

export default Hero;
