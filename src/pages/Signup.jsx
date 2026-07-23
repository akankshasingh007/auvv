import { useState } from "react";
import { Link } from "react-router-dom";
import { LockKeyhole, User, AlertCircle, CheckCircle2, ShieldPlus } from "lucide-react";
import { registerUser } from "../lib/store";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("developer");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }
    const res = await registerUser({ username: username.trim(), password, role });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setDone(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#0f172a] via-[#0c4a6e] to-[#020617] px-4 pt-24 pb-12">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center mb-4">
            <ShieldPlus className="text-sky-400" size={26} />
          </div>
          <h1 className="text-2xl font-black font-outfit text-white uppercase tracking-tight">
            Request Access
          </h1>
          <p className="text-zinc-400 text-sm font-light mt-1 text-center">
            New accounts require approval by an active developer
          </p>
        </div>

        {done ? (
          <div className="bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-8 shadow-xl backdrop-blur-md flex flex-col items-center gap-4 text-center">
            <CheckCircle2 className="text-sky-400" size={40} />
            <h2 className="text-lg font-bold text-white font-outfit">Request Submitted</h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Your {role} registration is pending approval by an active developer. You will be
              able to sign in once your account is activated.
            </p>
            <Link
              to="/login"
              className="mt-2 bg-sky-500 hover:bg-sky-400 text-white font-space font-bold uppercase tracking-wider text-xs py-2.5 px-6 rounded-lg transition-colors"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-zinc-950/70 border border-zinc-800/80 rounded-2xl p-8 shadow-xl backdrop-blur-md flex flex-col gap-5"
          >
            {error && (
              <div className="flex items-start gap-2 text-sm bg-red-500/10 border border-red-500/30 text-red-300 rounded-lg p-3">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span className="font-light leading-relaxed">{error}</span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <span className="text-xs font-space uppercase tracking-wider text-zinc-400 font-bold">
                Requested Role
              </span>
              <div className="grid grid-cols-2 gap-2">
                {["developer", "admin"].map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setRole(r)}
                    className={`py-2.5 rounded-lg text-xs font-space font-bold uppercase tracking-wider border transition-colors ${
                      role === r
                        ? "bg-sky-500/20 border-sky-500/50 text-sky-300"
                        : "bg-black/40 border-zinc-800 text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-space uppercase tracking-wider text-zinc-400 font-bold">
                Username
              </span>
              <div className="flex items-center gap-2 bg-black/40 border border-zinc-800 rounded-lg px-3 focus-within:border-sky-500/60 transition-colors">
                <User size={16} className="text-zinc-500" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-600"
                  placeholder="Choose a username"
                />
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-space uppercase tracking-wider text-zinc-400 font-bold">
                Password
              </span>
              <div className="flex items-center gap-2 bg-black/40 border border-zinc-800 rounded-lg px-3 focus-within:border-sky-500/60 transition-colors">
                <LockKeyhole size={16} className="text-zinc-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-600"
                  placeholder="Choose a password"
                />
              </div>
            </label>

            <button
              type="submit"
              className="mt-2 bg-sky-500 hover:bg-sky-400 text-white font-space font-bold uppercase tracking-wider text-sm py-3 rounded-lg transition-colors"
            >
              Submit Request
            </button>

            <p className="text-center text-xs text-zinc-500 font-light">
              Already have an account?{" "}
              <Link to="/login" className="text-sky-400 hover:text-sky-300 font-medium">
                Sign in
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
