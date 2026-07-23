export default function Footer() {
  return (
    <footer className="max-w-[1200px] mx-auto px-4 py-8 mt-16 border-t border-gray-100">
      <p className="text-center text-text-muted text-sm">
        &copy; {new Date().getFullYear()} YourName. Built with Next.js & Tailwind CSS.
      </p>
    </footer>
  );
}
