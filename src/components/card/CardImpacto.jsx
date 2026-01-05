import S from "./card.module.scss";

const CardImpacto = (props) => {

  return (
    <>
      <div className={S.impactoCards}>
        <article className={S.impactocard}>
          <h3>{props.title}</h3>
          <p>{props.description}</p>
        </article>
      </div>
    </>
  );
};

export default CardImpacto;
