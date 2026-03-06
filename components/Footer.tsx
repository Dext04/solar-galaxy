import { Sun } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <Sun className="w-6 h-6 text-cyan" />
          <h3 className="text-xl font-bold">
            Solar <span className="text-cyan">Galaxy</span>
          </h3>
        </div>
        <p className="text-white/20 text-sm">Sydney, Australia</p>
        <p className="text-white/20 text-xs">
          &copy; {new Date().getFullYear()} Solar Galaxy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
