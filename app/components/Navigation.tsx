"use client";

import Link from "next/link";

export const Navigation = () => {
    return (
        <nav className="w-full">
            <ul className="flex items-bottom justify-start gap-6">
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>
            </ul>
        </nav>
    );
};
