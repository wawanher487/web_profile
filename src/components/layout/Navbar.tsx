"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = [
  { name: "Home", path: "#home" },
  { name: "Story", path: "#story" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

export default function Navbar() {
  const pathaname = usePathname();
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-gray-800 ">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-accent">Wawan Hermawan</h1>
        <div className="flex gap-6 text-sm">
          {menus.map((menu) => {
            const isActive = pathaname === menu.path;

            return (
              <Link
                key={menu.path}
                href={menu.path}
                className={`transitino ${isActive ? "text-accent font-bold" : "hover:text-cyan-600"}`}
              >
                {menu.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
