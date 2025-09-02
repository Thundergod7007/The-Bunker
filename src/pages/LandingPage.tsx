import React from "react";
import { Twitter, Youtube, Twitch, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-full bg-[url('C:\Users\edidi\OneDrive\Documents\Programming\my-project\src\assets\gaming-9178794_640.png')] bg-repeat opacity-10 animate-[pulse_6s_infinite]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/50 to-neutral-900" />
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-primary rounded-full opacity-30 animate-bounce"
                        style={{
                            width: `${Math.random() * 6 + 4}px`,
                            height: `${Math.random() * 6 + 4}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animationDuration: `${Math.random() * 10 + 5}s`,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    />
                ))}
            </div>

            {/* Content wrapper */}
            <div className="relative z-10 text-center">
                {/* Header */}
                <header className="mb-10 animate-pulse">
                    <h1 className="text-5xl font-extrabold tracking-widest text-primary drop-shadow-[0_0_15px_#84cc16]">
                        THE BUNKER
                    </h1>
                    <p className="text-neutral-400 mt-2 text-lg italic">
                        A hideout for gamers & creators — no sunlight allowed ☢️
                    </p>
                </header>

                {/* Call to Action */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/SignIn"  className="bg-lime-500 hover:bg-lime-600 text-black font-bold py-3 px-6 rounded-2xl shadow-lg transition-transform hover:scale-110 hover:rotate-1">
                        Enter The Bunker
                    </Link>
                    <button className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 font-bold py-3 px-6 rounded-2xl shadow-lg transition-transform hover:scale-110 hover:-rotate-1">
                        Learn More
                    </button>
                </div>

                {/* Social Media Links */}
                <div className="mt-10 flex gap-6 justify-center text-3xl">
                    <a href="#" className="transition-transform hover:scale-125 text-neutral-400 hover:text-primary hover:drop-shadow-[0_0_12px_#84cc16]" aria-label="Twitter">
                        <Twitter />
                    </a>
                    <a href="#" className="transition-transform hover:scale-125 text-neutral-400 hover:text-primary hover:drop-shadow-[0_0_12px_#84cc16]" aria-label="Discord">
                        <MessageCircle />
                    </a>
                    <a href="#" className="transition-transform hover:scale-125 text-neutral-400 hover:text-primary hover:drop-shadow-[0_0_12px_#84cc16]" aria-label="YouTube">
                        <Youtube />
                    </a>
                    <a href="#" className="transition-transform hover:scale-125 text-neutral-400 hover:text-primary hover:drop-shadow-[0_0_12px_#84cc16]" aria-label="Twitch">
                        <Twitch />
                    </a>
                </div>

                {/* Footer */}
                <footer className="mt-10 text-neutral-600 text-sm">
                    © {new Date().getFullYear()} The Bunker. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
