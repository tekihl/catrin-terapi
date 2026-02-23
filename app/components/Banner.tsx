"use client";

import { Navigation } from "./Navigation";
import Image from "next/image";

export const Banner = () => {
    return (
        <header className="grid grid-cols-[1fr_auto_1fr] items-end font-normal font-bold text-[12pt] border-gray-100 rounded pt-8 px-10">
            <div className="justify-self-start">
                <Navigation />
            </div>
            <div className="justify-self-center">
                <Image
                    src="/logo-ckterapi.png?v=20260218"
                    alt="Catrin Terapi logo"
                    width={250}
                    height={100}
                    unoptimized
                />
            </div>
            <div />
        </header>
    );
};
