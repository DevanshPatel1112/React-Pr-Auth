import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, user, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-950 text-white font-sans">
      
      {/* Left Side: Editorial Image */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900">
        <img 
          src="https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=1920&auto=format&fit=crop" 
          alt="Streetwear Culture" 
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
        <div className="relative z-10 p-12 flex flex-col justify-end w-full">
          <h1 className="text-6xl font-black tracking-tighter uppercase mb-4">HYPEX.</h1>
          <p className="text-zinc-400 text-lg tracking-wide max-w-md">Access the syndicate. Exclusive drops, raw aesthetics, and underground culture.</p>
        </div>
      </div>

      {/* Right Side: Brutalist Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 xl:p-24">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold tracking-tight mb-2">AUTHENTICATE</h2>
          <p className="text-zinc-500 mb-10 text-sm tracking-widest uppercase">Enter your credentials</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-600 outline-none focus:border-white transition-colors duration-300"
                placeholder="EMAIL ADDRESS"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-600 outline-none focus:border-white transition-colors duration-300 pr-10"
                placeholder="PASSWORD"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p className="text-red-500 text-sm tracking-wide bg-red-500/10 p-3 border-l-2 border-red-500">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 mt-4 hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isLoading ? "Verifying..." : "Enter Portal"}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-zinc-900 flex justify-between items-center text-xs tracking-widest uppercase text-zinc-500">
            <span>No Access?</span>
            <Link to="/signup" className="text-white hover:underline underline-offset-4 transition-all">
              Request Entry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;