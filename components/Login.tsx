import React, { useState } from "react";
import { MOCK_USERS } from "../constants";
import { Role, type User } from "../types";
import { BookOpenIcon } from "./icons";

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLoginView) {
      const user = MOCK_USERS.find((u) => u.email === email);
      if (user) {
        // In a real app, you'd verify the password hash
        onLogin(user);
      } else {
        setError("Invalid credentials. Please try again.");
      }
    } else {
      // Signup logic (mocked)
      const existingUser = MOCK_USERS.find((u) => u.email === email);
      if (existingUser) {
        setError("A user with this email already exists.");
        return;
      }
      if (!name || !email || !password) {
        setError("Please fill all fields.");
        return;
      }
      // In a real app, this would create a new user in the DB.
      // For this demo, we'll just log them in as a new member.
      const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        role: Role.Member,
        membershipId: `MEM${Date.now().toString().slice(-4)}`,
      };
      onLogin(newUser);
    }
  };

  const handleDemoLogin = (user: User) => {
    onLogin(user);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary-100 dark:bg-secondary-900 text-secondary-800 dark:text-secondary-200">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-secondary-800 rounded-2xl shadow-2xl animate-fadeIn">
        <div className="text-center">
          <BookOpenIcon className="w-16 h-16 mx-auto text-primary-600 dark:text-primary-500" />
          <h1 className="mt-4 text-4xl font-extrabold text-secondary-900 dark:text-white">
            AAU Library Hub
          </h1>
          <p className="mt-2 text-secondary-600 dark:text-secondary-400">
            {isLoginView
              ? "Welcome back! Please sign in."
              : "Create an account to get started."}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleAuthAction}>
          {!isLoginView && (
            <div className="relative">
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="peer h-10 w-full border-b-2 border-secondary-300 dark:border-secondary-600 text-secondary-900 dark:text-white bg-transparent placeholder-transparent focus:outline-none focus:border-primary-600 dark:focus:border-primary-500"
                placeholder="Full Name"
              />
              <label
                htmlFor="name"
                className="absolute left-0 -top-3.5 text-secondary-600 dark:text-secondary-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-secondary-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-primary-600 dark:peer-focus:text-primary-500 peer-focus:text-sm"
              >
                Full Name
              </label>
            </div>
          )}
          <div className="relative">
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="peer h-10 w-full border-b-2 border-secondary-300 dark:border-secondary-600 text-secondary-900 dark:text-white bg-transparent placeholder-transparent focus:outline-none focus:border-primary-600 dark:focus:border-primary-500"
              placeholder="Email address"
            />
            <label
              htmlFor="email-address"
              className="absolute left-0 -top-3.5 text-secondary-600 dark:text-secondary-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-secondary-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-primary-600 dark:peer-focus:text-primary-500 peer-focus:text-sm"
            >
              Email address
            </label>
          </div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="peer h-10 w-full border-b-2 border-secondary-300 dark:border-secondary-600 text-secondary-900 dark:text-white bg-transparent placeholder-transparent focus:outline-none focus:border-primary-600 dark:focus:border-primary-500"
              placeholder="Password"
            />
            <label
              htmlFor="password"
              className="absolute left-0 -top-3.5 text-secondary-600 dark:text-secondary-400 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-secondary-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-primary-600 dark:peer-focus:text-primary-500 peer-focus:text-sm"
            >
              Password
            </label>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 active:bg-primary-800 active:ring-4 active:ring-primary-300 dark:active:ring-primary-700 transition-all duration-150"
            >
              {isLoginView ? "Sign in" : "Create Account"}
            </button>
          </div>
        </form>

        <div className="text-center">
          <button
            onClick={() => {
              setIsLoginView(!isLoginView);
              setError("");
            }}
            className="font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
          >
            {isLoginView
              ? "Need an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-secondary-300 dark:border-secondary-600"></div>
          <span className="flex-shrink mx-4 text-secondary-500 dark:text-secondary-400">
            Or continue with a demo account
          </span>
          <div className="flex-grow border-t border-secondary-300 dark:border-secondary-600"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MOCK_USERS.slice(0, 3).map((user) => (
            <button
              key={user.id}
              onClick={() => handleDemoLogin(user)}
              className="w-full inline-flex justify-center py-2 px-4 border border-secondary-300 dark:border-secondary-600 rounded-md shadow-sm bg-white dark:bg-secondary-700 text-sm font-medium text-secondary-500 dark:text-secondary-200 hover:bg-secondary-50 dark:hover:bg-secondary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 active:ring-4 active:ring-primary-200 dark:active:ring-primary-800 transition-all duration-150"
            >
              {user.role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;
