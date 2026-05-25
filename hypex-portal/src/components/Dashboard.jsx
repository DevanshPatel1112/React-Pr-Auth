import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-6xl font-black tracking-tighter uppercase mb-4">HYPEX ARCHIVE</h1>
      <p className="text-zinc-500 tracking-widest uppercase mb-12">Access Granted. Welcome to the inside.</p>
      
      <button 
        onClick={handleLogout}
        className="border border-zinc-800 hover:bg-white hover:text-black transition-colors px-8 py-3 text-sm font-bold uppercase tracking-widest"
      >
        Sever Connection
      </button>
    </div>
  );
};

export default Dashboard;