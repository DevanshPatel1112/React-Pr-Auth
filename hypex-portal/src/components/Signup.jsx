import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [register, setRegister] = useState({ name: "", email: "", password: "", role: "user" });

  const handleChange = (e) => {
    setRegister({ ...register, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    axios.post("https://backend-auth-c86g.onrender.com/api/auth/register", register)
      .then(() => navigate("/login"))
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row-reverse bg-zinc-950 text-white font-sans">
      
      {/* Right Side: Editorial Image */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900">
        <img 
          src="https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?q=80&w=1920&auto=format&fit=crop" 
          alt="Sneaker Culture" 
          className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
        <div className="relative z-10 p-12 flex flex-col justify-end w-full">
          <h1 className="text-6xl font-black tracking-tighter uppercase mb-4 text-right">JOIN.</h1>
          <p className="text-zinc-400 text-lg tracking-wide max-w-md ml-auto text-right">Forge your identity. The archive awaits.</p>
        </div>
      </div>

      {/* Left Side: Brutalist Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 xl:p-24">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold tracking-tight mb-2">INITIATE</h2>
          <p className="text-zinc-500 mb-10 text-sm tracking-widest uppercase">Establish your profile</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              name="name"
              value={register.name}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-600 outline-none focus:border-white transition-colors duration-300"
              placeholder="FULL IDENTIFIER"
            />

            <input
              type="email"
              name="email"
              value={register.email}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-600 outline-none focus:border-white transition-colors duration-300"
              placeholder="EMAIL ADDRESS"
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={register.password}
                onChange={handleChange}
                required
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-white placeholder-zinc-600 outline-none focus:border-white transition-colors duration-300 pr-10"
                placeholder="SECURITY KEY"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 mt-8 hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isLoading ? "Processing..." : "Create Identity"}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-zinc-900 flex justify-between items-center text-xs tracking-widest uppercase text-zinc-500">
            <span>Already Indexed?</span>
            <Link to="/login" className="text-white hover:underline underline-offset-4 transition-all">
              Authenticate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;