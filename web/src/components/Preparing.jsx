export default function Preparing({ title, body }) {
  return (
    <div className="prep">
      <div className="tape prep-tape" aria-hidden="true" />
      <div className="prep-text">
        <p className="prep-title">{title}</p>
        <p className="prep-body">{body}</p>
      </div>
      <div className="stamp prep-stamp" aria-hidden="true">
        <span className="stamp-big">COMING</span>
        <span className="stamp-rule" />
        <span className="stamp-small">SOON</span>
      </div>
    </div>
  );
}
