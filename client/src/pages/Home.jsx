import { Link } from "react-router-dom";

import {
  Lock,
  Sparkles,
  ShieldAlert
} from "lucide-react";

function Home() {

  const cards = [
    {
      icon: <Lock size={55} />,
      title: "Password Analysis",
      description:
        "Check password strength, entropy, crack time, and security score.",
    },
    {
      icon: <Sparkles size={55} />,
      title: "AI Suggestions",
      description:
        "Receive smart recommendations powered by Google Gemini AI.",
    },
    {
      icon: <ShieldAlert size={55} />,
      title: "Breach Detection",
      description:
        "Check whether your password has appeared in previous data breaches.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F5]">

      <section className="max-w-6xl mx-auto text-center py-24">

        <h1 className="text-6xl font-bold text-slate-800">
          AI Password Strength Analyzer
        </h1>

        <p className="mt-6 text-gray-600 text-lg max-w-3xl mx-auto">
          Analyze your password strength using AI,
          detect breached passwords,
          estimate crack time,
          and receive personalized security suggestions
          powered by Google Gemini.
        </p>

        <Link
          to="/analyzer"
          className="inline-flex items-center gap-3 mt-10 bg-slate-800 text-white px-8 py-4 rounded-xl hover:bg-black transition"
        >
          Analyze Password
        </Link>

      </section>

      <section className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-8">

        {cards.map((card, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center hover:shadow-lg transition"
          >

            <div className="flex justify-center text-slate-700 mb-6">
              {card.icon}
            </div>

            <h2 className="text-3xl font-semibold mb-4">
              {card.title}
            </h2>

            <p className="text-gray-600 leading-8">
              {card.description}
            </p>

          </div>

        ))}

      </section>

    </div>
  );
}

export default Home;