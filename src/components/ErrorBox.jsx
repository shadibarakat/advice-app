export default function ErrorBox({ message }) {
  return (
    <div className="errorBox" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}
