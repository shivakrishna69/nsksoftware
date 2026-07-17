import "./PageHeader.css";

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="page-header">
      <div className="page-header-blob" aria-hidden="true" />
      <div className="container page-header-inner">
        {eyebrow && <span className="eyebrow eyebrow-inverse">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
