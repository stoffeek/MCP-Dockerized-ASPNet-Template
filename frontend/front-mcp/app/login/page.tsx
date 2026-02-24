"use client";

import { useState } from "react";

export default function LoginPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Async-funktion som anropar backend och hanterar svar
    const login = async () => {
        const res = await fetch("http://localhost:5000/api/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();
        if (res.ok) {
            alert("logged in as " + data.username);
        } else {
            alert("failed to login");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
            <div className="tech-border-clip w-full max-w-md flex flex-col gap-5">
                <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-syne), var(--font-geist-sans), sans-serif" }}>
                    Logga in
                </h1>
                <input
                    type="text"
                    placeholder="Användarnamn"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-md border border-[var(--border)] bg-white/5 px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
                <input
                    type="password"
                    placeholder="Lösenord"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-[var(--border)] bg-white/5 px-4 py-3 text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                />
                <button
                    onClick={login}
                    className="mt-1 rounded-full bg-[var(--accent)] py-3 px-6 font-medium text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                    Logga in
                </button>
            </div>
        </div>
    );
}