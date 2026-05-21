import PageLayout from "../components/layout/PageLayout";
import PageHeader from "../components/shared/PageHeader";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { useState } from "react";

const symptoms = [
  { name: "Irregular periods", weight: 3, desc: "Cycles shorter than 21 or longer than 35 days" },
  { name: "Weight gain", weight: 2, desc: "Unexplained weight gain especially around the belly" },
  { name: "Acne breakouts", weight: 2, desc: "Persistent acne, especially along jawline" },
  { name: "Excessive hair growth", weight: 3, desc: "Unwanted hair on face, chest, or back" },
  { name: "Hair thinning", weight: 2, desc: "Thinning hair on the scalp" },
  { name: "Mood swings", weight: 1, desc: "Frequent emotional ups and downs" },
  { name: "Fatigue", weight: 1, desc: "Persistent tiredness despite adequate sleep" },
  { name: "Difficulty losing weight", weight: 2, desc: "Weight loss resistance despite diet and exercise" },
  { name: "Dark skin patches", weight: 2, desc: "Darkening of skin in neck, groin, or underarms" },
  { name: "Pelvic pain", weight: 1, desc: "Chronic lower abdominal or pelvic pain" },
];

const PCOSChecker = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (name: string) => {
    setSelected((prev) =>
      prev.includes(name)
        ? prev.filter((s) => s !== name)
        : [...prev, name]
    );
  };

  const riskScore = selected.reduce(
    (sum, name) =>
      sum + (symptoms.find((s) => s.name === name)?.weight || 0),
    0
  );

  const maxScore = symptoms.reduce((sum, s) => sum + s.weight, 0);

  const riskPercent = Math.round((riskScore / maxScore) * 100);

  const riskLevel =
    riskPercent < 25
      ? "Low"
      : riskPercent < 55
      ? "Moderate"
      : "High";

  return (
    <PageLayout>
      <PageHeader
        title="PCOS Risk Checker"
        subtitle="AI-powered screening tool — select symptoms to assess risk"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT */}
        <div className="lg:col-span-2">

          <h2 className="font-display text-xl font-bold mb-5">
            Select Symptoms
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {symptoms.map((symptom) => {

              const active = selected.includes(symptom.name);

              return (

                <button
                  key={symptom.name}
                  onClick={() => toggle(symptom.name)}
                  className={`text-left rounded-2xl p-5 transition-all duration-300 ${
                    active
                      ? "gradient-terra text-white shadow-soft"
                      : "bg-card shadow-card hover:shadow-elevated"
                  }`}
                >

                  <p className="font-bold text-lg">
                    {active ? "✓ " : "○ "}
                    {symptom.name}
                  </p>

                  <p className="text-sm opacity-80 mt-2">
                    {symptom.desc}
                  </p>

                </button>

              );

            })}

          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* RISK */}
          <div className="bg-card rounded-2xl p-6 shadow-card">

            <div className="flex items-center gap-3 mb-6">

              <Activity size={18} />

              <h3 className="font-display text-xl font-bold">
                Risk Assessment
              </h3>

            </div>

            <div className="flex justify-center mb-6">

              <div className="relative w-36 h-36">

                <svg width="144" height="144">

                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    fill="none"
                    stroke="#ececec"
                    strokeWidth="8"
                  />

                  <motion.circle
                    cx="72"
                    cy="72"
                    r="58"
                    fill="none"
                    stroke={
                      riskPercent < 25
                        ? "#7aa874"
                        : riskPercent < 55
                        ? "#f4b942"
                        : "#ef4444"
                    }
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 58}
                    initial={{
                      strokeDashoffset: 2 * Math.PI * 58,
                    }}
                    animate={{
                      strokeDashoffset:
                        2 *
                        Math.PI *
                        58 *
                        (1 - riskPercent / 100),
                    }}
                    transform="rotate(-90 72 72)"
                  />

                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">

                  <span className="text-4xl font-bold">
                    {riskPercent}%
                  </span>

                  <span className="text-sm font-semibold">
                    {riskLevel}
                  </span>

                </div>

              </div>

            </div>

            <p className="text-center text-muted-foreground mb-4">
              {selected.length} symptoms selected
            </p>

            <p className="text-center text-sm leading-relaxed text-muted-foreground">

              {selected.length === 0 &&
                "Select symptoms above to get risk assessment."}

              {selected.length > 0 &&
                riskLevel === "Low" &&
                "Low risk. Maintain healthy lifestyle habits."}

              {selected.length > 0 &&
                riskLevel === "Moderate" &&
                "Moderate symptoms detected. Consider consultation."}

              {selected.length > 0 &&
                riskLevel === "High" &&
                "High risk indicators present. Consult a gynecologist."}

            </p>

          </div>

          {/* HORMONES */}
          <div className="gradient-plum rounded-2xl p-6 shadow-soft">

            <h3 className="font-display font-bold mb-4">
              Hormone Dashboard
            </h3>

            <div className="grid grid-cols-3 gap-3">

              {[
                "Estrogen",
                "Progesterone",
                "Testosterone",
              ].map((h) => (

                <div
                  key={h}
                  className="bg-white/20 rounded-xl p-3 text-center"
                >

                  <p className="text-xs">
                    {h}
                  </p>

                  <p className="font-bold">
                    Normal
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </PageLayout>
  );
};

export default PCOSChecker;