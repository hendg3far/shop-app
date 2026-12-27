export default function ErrorMessage({ message }) {
  return (
    <p role="alert" className="py-16 text-center text-pink">
      {message}
    </p>
  );
}
