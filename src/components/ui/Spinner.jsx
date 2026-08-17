export default function Spinner({ fullScreen = false }) {
  if (fullScreen) {
    return (
      <div className="spinner-wrap">
        <span className="spinner" />
      </div>
    );
  }
  return <span className="spinner" />;
}