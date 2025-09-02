import React, { useState } from "react";

// Dummy User class to simulate saving user data
class UserManager {
    private users: { [key: string]: string } = {};

    addUser(username: string, password: string) {
        this.users[username] = password;
    }

    validateUser(username: string, password: string) {
        return this.users[username] === password;
    }
}

const userManager = new UserManager();

export default function SignIn() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (userManager.validateUser(username, password)) {
            setMessage(`Welcome back, ${username}! 🔑`);
        } else {
            userManager.addUser(username, password);
            setMessage(`New user created: ${username} 🚀`);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Inline particle animation CSS */}
            <style>{`
        @keyframes floaty {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(-15px); opacity: 0.8; }
        }
      `}</style>

            {/* Background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="w-full h-full bg-[url('C:\Users\edidi\OneDrive\Documents\Programming\my-project\src\assets\gaming-9178794_640.png')] bg-repeat opacity-10 animate-[pulse_6s_infinite]" />
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-primary rounded-full opacity-30"
                        style={{
                            width: `${Math.random() * 6 + 4}px`,
                            height: `${Math.random() * 6 + 4}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animation: `floaty ${Math.random() * 6 + 4}s ease-in-out infinite`,
                        }}
                    />
                ))}
            </div>

            {/* Sign In Box */}
            <div className="relative z-10 bg-neutral-800 p-10 rounded-2xl shadow-2xl w-full max-w-md border border-primary/30">
                <h1 className="text-3xl font-bold text-primary mb-6 text-center drop-shadow-[0_0_15px_#84cc16]">
                    Sign In to The Bunker
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-primary transition"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-primary transition"
                    />

                    <button
                        type="submit"
                        className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold py-3 px-6 rounded-xl shadow-lg transition transform hover:scale-105 hover:rotate-1 active:scale-95 active:-rotate-1"
                    >
                        Enter The Bunker
                    </button>
                </form>

                {message && (
                    <p className="mt-6 text-center text-primary font-semibold animate-pulse">
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}
