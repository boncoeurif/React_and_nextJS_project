"use client";

import { useState } from "react";

// Controlled form inputs + validation + localStorage (browser storage).
// For this school project, use fictional details only — never a real password.
export default function LoginPage() {
  const [mode, setMode] = useState("register"); // "register" or "login"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setMessage("");

    const users = JSON.parse(localStorage.getItem("ssUsers") || "[]");

    if (!email.trim() || !password.trim() || (mode === "register" && !name.trim())) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (!email.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (password.length < 4) {
      setMessage("Password must be at least 4 characters.");
      return;
    }

    if (mode === "register") {
      if (users.some((user) => user.email === email)) {
        setMessage("This email is already registered. Please log in.");
        return;
      }
      users.push({ name: name.trim(), email: email.trim(), password: password });
      localStorage.setItem("ssUsers", JSON.stringify(users));
      localStorage.setItem(
        "ssCurrentUser",
        JSON.stringify({ name: name.trim(), email: email.trim() })
      );
      setMessage("Account created. You are now logged in.");
    } else {
      const found = users.find(
        (user) => user.email === email.trim() && user.password === password
      );
      if (!found) {
        setMessage("No matching account found. Please register first.");
        return;
      }
      localStorage.setItem(
        "ssCurrentUser",
        JSON.stringify({ name: found.name, email: found.email })
      );
      setMessage("Welcome back, " + found.name + "!");
    }

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">
        {mode === "register" ? "Create an account" : "Log in"}
      </h1>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setMessage("");
          }}
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
            mode === "register"
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          Register
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setMessage("");
          }}
          className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
            mode === "login"
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          Login
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        {mode === "register" && (
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        {/* TODO (YOUR WORK): add a "Confirm password" field for registration
            and check that both passwords match. */}

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {mode === "register" ? "Create account" : "Log in"}
        </button>
      </form>

      {message && (
        <p className="mt-4 rounded-lg bg-indigo-50 p-3 text-sm text-indigo-800">
          {message}
        </p>
      )}
    </div>
  );
}
