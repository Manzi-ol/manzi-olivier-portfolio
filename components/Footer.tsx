export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-800 text-center">
      <p className="text-gray-600 text-sm font-mono">
        Built by{" "}
        <span className="text-accent">Manzi Olivier</span>
        {" "}· {new Date().getFullYear()}
      </p>
    </footer>
  );
}
