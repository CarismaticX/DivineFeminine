import { useNavigate } from "react-router-dom";
import {
  Heart,
  Brain,
  Dumbbell,
  Stethoscope,
  Activity,
  Pill,
  Utensils,
  BookOpen,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: <Heart size={22} />,
    title: "Period Tracker",
    desc: "Track cycles",
    path: "/period",
  },

  {
    icon: <Brain size={22} />,
    title: "Mental Health",
    desc: "Mood journaling",
    path: "/mental-health",
  },

  {
    icon: <Utensils size={22} />,
    title: "Nutrition",
    desc: "Healthy diet",
    path: "/nutrition",
  },

  {
    icon: <Dumbbell size={22} />,
    title: "Exercise",
    desc: "Workout plans",
    path: "/exercise",
  },

  {
    icon: <Activity size={22} />,
    title: "PCOS Checker",
    desc: "Risk assessment",
    path: "/pcos",
  },

  {
    icon: <Pill size={22} />,
    title: "Anemia Scanner",
    desc: "Iron detection",
    path: "/anemia",
  },

  {
    icon: <Stethoscope size={22} />,
    title: "Find Doctor",
    desc: "Nearby specialists",
    path: "/doctor-finder",
  },

  {
    icon: <BookOpen size={22} />,
    title: "Health Wallet",
    desc: "Medical records",
    path: "/health-wallet",
  },
];

const insights = [
  {
    title: "Ovulation Phase",
    text: "Energy is high today.",
    icon: "🌟",
  },

  {
    title: "Iron Tip",
    text: "Eat spinach and lentils.",
    icon: "🥬",
  },

  {
    title: "Sleep Tip",
    text: "Keep room cool tonight.",
    icon: "🌙",
  },
];

function Index() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-pink-50 p-8">

      {/* HERO */}

      <section className="bg-pink-200 rounded-3xl p-12 mb-12 text-center">

        <h1 className="text-5xl font-bold text-pink-800 mb-4">
          Your Complete Women's Health Companion
        </h1>

        <button
          onClick={() => navigate("/period")}
          className="
            bg-pink-600
            text-white
            px-6
            py-3
            rounded-xl
          "
        >
          Start Tracking
        </button>

      </section>

      {/* TOOLS */}

      <section className="mb-12">

        <div className="flex gap-2 mb-6">

          <TrendingUp />

          <h2 className="text-2xl font-bold">
            All Health Tools
          </h2>

        </div>

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-4
        ">

          {features.map((f) => (

            <div
              key={f.title}
              onClick={() => navigate(f.path)}
              className="
                bg-white
                p-6
                rounded-2xl
                shadow
                cursor-pointer
                hover:scale-105
                transition
              "
            >

              {f.icon}

              <h3 className="font-bold mt-3">
                {f.title}
              </h3>

              <p className="text-sm text-gray-500">
                {f.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* DASHBOARD */}

      <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-6
      ">

        <div className="
          bg-white
          rounded-2xl
          p-8
          shadow
        ">

          <h2 className="text-xl font-bold mb-4">
            Cycle Overview
          </h2>

          <p>Current Day: 12</p>
          <p>Phase: Follicular</p>
          <p>Fertility: Medium</p>

        </div>

        <div className="
          bg-white
          rounded-2xl
          p-8
          shadow
        ">

          <h2 className="text-xl font-bold mb-4">
            Mood Tracker
          </h2>

          <div className="flex gap-3 text-2xl">

            <span>😊</span>
            <span>😐</span>
            <span>😔</span>

          </div>

        </div>

        <div className="
          bg-white
          rounded-2xl
          p-8
          shadow
        ">

          <div className="flex gap-2 mb-4">

            <Lightbulb />

            <h2 className="text-xl font-bold">
              Daily Insights
            </h2>

          </div>

          {insights.map((item) => (

            <div
              key={item.title}
              className="
                bg-pink-100
                p-3
                rounded-xl
                mb-3
              "
            >

              <p className="font-bold">
                {item.icon} {item.title}
              </p>

              <p>
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </main>
  );
}

export default Index;