export default function Loader({ text = "Loading...", className = "" }) {
  return (
    <div role="status" className={"loader " + className}>
      <span className="spinner" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
