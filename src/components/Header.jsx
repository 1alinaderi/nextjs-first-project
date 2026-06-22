"use client"

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

const Header = () => {
  const pathname = usePathname();
  const router = useRouter()

  const links = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Faq", href: "/faq" },
    { title: "Products", href: "/products" },
    { title: "Users", href: "/users" },
  ];


  function handleClick() {
    router.push("/about")
  }


  return (
    <header className="bg-slate-800 p-4">
      <nav>
        <button onClick={handleClick} className="bg-blue-400 p-3 rounded-2xl mb-3">Click me</button>
        <ul className="flex gap-3">
          {links.map((link , index) => (
            <li key={index}>
              <Link className={pathname === link.href ? "text-red-500" : "text-white"} href={link.href}>{link.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
