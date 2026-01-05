import S from "./colunaRodape.module.scss"
export default function colunaRodape(props) {
  return (
    <div className={S.itemRodape}>
      {props.icon && <span className={`icone icone-${props.icon}`} />}
      <span>{props.title}</span>
    </div>
  );
}