import { useNavigate } from "react-router-dom";
import {
  Heart,
  Brain,
  Dumbbell,
  Utensils,
} from "lucide-react";

const features = [
  {
    icon: <Heart size={22} />,
    title: "Period Tracker",
    desc: "Track your cycle",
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
    desc: "Healthy diet plans",
    path: "/nutrition",
  },
  {
    icon: <Dumbbell size={22} />,
    title: "Exercise",
    desc: "Workout guidance",
    path: "/exercise",
  },
];

function Index() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-pink-50">

      {/* HERO */}
      <section className="px-8 py-20 text-center">

        <h1 className="text-5xl font-bold text-pink-700 mb-4">
          Divine Feminine
        </h1>

        <p className="text-gray-600 mb-8">
          Your complete women’s health companion
        </p>

        <button
          onClick={() => navigate("/period")}
          className="bg-pink-600 text-white px-6 py-3 rounded-xl"
        >
          Start Tracking
        </button>

      </section>

      {/* FEATURES */}

      <section className="px-8 pb-16">

        <h2 className="text-2xl font-bold mb-8">
          Health Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

          {features.map((item) => (

            <div
              key={item.title}
              onClick={() => navigate(item.path)}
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

              <div className="mb-3 text-pink-600">
                {item.icon}
              </div>

              <h3 className="font-bold">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Index;