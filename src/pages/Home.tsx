import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


import bgImage from "../assets/gaming-9178794_640.png"; // <-- import image properly

export default function Home() {
    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute -z-10 inset-0 pointer-events-none">
                <div
                    className="w-full h-full bg-repeat opacity-10 animate-[pulse_6s_infinite]"
                    style={{ backgroundImage: `url(${bgImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/50 to-neutral-900" />
            </div>
            <div className="flex min-h-screen min-w-screen bg-neutral-950 text-white">
                {/* Sidebar */}
                <aside className="w-64 p-4 border-r border-neutral-800 hidden md:block">
                    <h2 className="text-xl font-bold mb-4">The Bunker</h2>
                    <nav className="space-y-2">
                        <Button variant="ghost" className="w-full justify-start">🏠 Home</Button>
                        <Button variant="ghost" className="w-full justify-start">🔥 Trending</Button>
                        <Button variant="ghost" className="w-full justify-start">⚙️ Settings</Button>
                    </nav>
                </aside>

                {/* Feed */}
                <main className="flex-1 p-6 space-y-4">
                    {[1, 2, 3].map((post) => (
                        <Card key={post} className="bg-neutral-900 border border-neutral-800">
                            <CardHeader>
                                <h3 className="font-semibold">User #{post}</h3>
                            </CardHeader>
                            <CardContent>
                                <p className="text-neutral-300">This is a placeholder post in The Bunker feed.</p>
                            </CardContent>
                        </Card>
                    ))}
                </main>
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
        </div>
    );
}

