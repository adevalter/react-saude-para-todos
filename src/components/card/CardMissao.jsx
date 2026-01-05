import S from "./card.module.scss";

const Card = (props) => {

  return (
    <>
      <div className={S.cards}>
        <article className={S.card}>
          <h3>{props.title}</h3>
          <p>{props.description}</p>
        </article>
      </div>
    </>
  );
};

export default Card;
