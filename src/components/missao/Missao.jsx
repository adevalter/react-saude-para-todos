import Card from "../card/CardMissao";
import S from "./missao.module.scss";
import { dadosMissao } from "../../data/data";

const Missao = () => {
  return (
    <section className={S.missao}>
      <h2>Nossa Missão</h2>
      <p className={S.missao_text}>
        Transformar vidas através do acesso universal a saúde de qualidade
      </p>
       <div className={S.missao_boxCard}>
      {dadosMissao.map((item, index) => {
        return(
        <Card key={index} title={item.title} description={item.description} />
        )
      })}
    </div>
    </section>
  );
};

export default Missao;
