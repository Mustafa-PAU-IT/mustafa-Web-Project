import React from "react";
import { roboto } from "@/app/ui/fonts";
import Image from "next/image";

export default function Page(){
    return (
        <div className="bg-white p-4 rounded-lg shadow-md">
            <h1 className={`${roboto.className} text-2xl`}>Mustafa Page</h1>
            <p>Welcome to my page!</p>
            <Image
                src="/robot.jpg"
                alt=""
                width={300}
                height={200}
            />
        </div>
    );
}