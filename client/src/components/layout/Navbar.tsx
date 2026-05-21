import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Home,
  Brain,
  Dumbbell,
  Activity,
  Pill,
  Stethoscope,
  BookOpen,
  Shield,
  Menu,
  X
} from "lucide-react";

const links = [
  { path: "/", icon: Home, label: "Dashboard" },
  { path: "/period", icon: Heart, label: "Period Tracker" },
  { path: "/mental-health", icon: Brain, label: "Mental Health" },
  { path: "/exercise", icon: Dumbbell, label: "Exercise & Yoga" },
  { path: "/pcos", icon: Activity, label: "PCOS Checker" },
  { path: "/anemia", icon: Pill, label: "Anemia Scanner" },
  { path: "/doctor-finder", icon: Stethoscope, label: "Find Doctor" },
  { path: "/health-wallet", icon: BookOpen, label: "Health Wallet" },
  { path: "/sos", icon: Shield, label: "SOS" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-rose-100">

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-3">

            <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center text-white shadow-md">
              <Heart size={20} fill="currentColor" />
            </div>

            <span className="text-2xl font-bold text-rose-600">
              DivineFeminine
            </span>

          </NavLink>

          {/* DESKTOP */}
          <div className="hidden lg:flex items-center gap-6">

            {links
              .filter(link => link.path !== "/sos")
              .map((link) => {

                const isActive = location.pathname === link.path;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                      isActive
                        ? "bg-rose-50 text-rose-600"
                        : "text-slate-600 hover:text-rose-500"
                    }`}
                  >
                    {link.label}
                  </NavLink>
                );
              })}

            <NavLink
              to="/sos"
              className="bg-gradient-to-r from-orange-400 to-rose-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md"
            >
              🚨 SOS
            </NavLink>

          </div>

          {/* MOBILE */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2"
          >
            {open ? <X size={22}/> : <Menu size={22}/>}
          </button>

        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity:0, y:-20 }}
            animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-20 }}
            className="absolute left-0 right-0 bg-white px-6 py-6 lg:hidden shadow-lg"
          >

            <div className="flex flex-col gap-4">

              {links.map((link) => {

                const isActive = location.pathname === link.path;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                      isActive
                        ? "bg-rose-50 text-rose-600"
                        : "text-slate-700"
                    }`}
                  >
                    <link.icon size={18}/>
                    {link.label}
                  </NavLink>
                );
              })}

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}