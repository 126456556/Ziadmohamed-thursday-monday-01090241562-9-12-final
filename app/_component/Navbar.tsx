import React from "react";
import Image from "next/image";
import Link from "next/link";
import images from "@/images/freshcart-logo.svg";

export default function Navbar() {
  return (
    <nav className="bg-emerald-500 flex justify-between items-center p-4">

      <div className="flex items-center gap-6">
        <Image src={images} alt="Logo" width={100} height={50} />

        <ul className="flex gap-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/Cart">Cart</Link>
          </li>
          <li>
            <Link href="/Brand">brands</Link>
          </li>
        </ul>
      </div>

      <ul className="flex gap-6">
        <li>
          <Link href="/login">Login</Link>
        </li>
        <li>
          <Link href="/signin">Signin</Link>
        </li>
      </ul>

    </nav>
  );
}