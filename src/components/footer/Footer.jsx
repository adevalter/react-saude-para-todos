import { redesSociais, contatos } from "../../data/rodape";
import ColunaRodape from "../coluna-rodape/ColunaRodape";
import logo from "../../assets/logo.png"
import S from "./footer.module.scss";
const Footer = () => {
  return (
    <footer>
      <section className={S.rodape}>
        <div className={S.rodape_row}>
          <div className={S.rodape_column}>
            <div className={S.rodape_logo}>
            <img src={logo} alt="Logo Site coração verde" />
            <h3>Médicos & Dentistas</h3>
            </div>
            <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
          </div>
          
          <div className={S.rodape_column}>
            <p>Contatos</p>
            {contatos.map((item, index) => {
              return <ColunaRodape key={index} icon={item.icon} title={item.title} />;
            })}
          </div>
          <div className={S.rodape_column}>
            <p>Rede Sociais</p>
            {redesSociais.map((item, index) => {
              return <ColunaRodape key={index} title={item.title} />;
            })}
          </div>
        </div>
         <div className={S.rodape_copy}>
             <p>&copy; 2024 © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.</p>
        </div>
       
      </section>
    </footer>
  );
};

export default Footer;
