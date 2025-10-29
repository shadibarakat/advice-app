export default function AdviceCard({ id, text }) {
  return (
    <article className="adviceCard">
      <p className="adviceText">“{text}”</p>
      <div className="meta">Slip ID: {id}</div>
    </article>
  );
}
