import S from "./impacto.module.scss"
import CardImpacto from "../card/CardImpacto";
import { dadosImpacto } from "../../data/data";
const Impacto = () => {
  return (
   <section className={S.missao}>
         <h2>Nossa Missão</h2>
         <p className={S.missao_text}>
           Transformar vidas através do acesso universal a saúde de qualidade
         </p>
         <div className={S.missao_boxCard}>
          {dadosImpacto.map((item, index) => {
            return(
            <CardImpacto key={index} title={item.title} description={item.description} />
            )
          })}
         </div>
       </section>
  )
}

export default Impacto
