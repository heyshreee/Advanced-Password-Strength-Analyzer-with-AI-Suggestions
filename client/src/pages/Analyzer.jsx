import { useState } from "react";
import { useEffect } from "react";
import API from "../services/api";

import {
    Eye,
    EyeOff,
    ShieldCheck,
    ShieldAlert,
    Sparkles,
    Lock,
    Copy,
    Check,
    KeyRound,
    Lightbulb,
} from "lucide-react";

import { useLocation } from "react-router-dom";

function Analyzer() {
    const location = useLocation();

    const [password, setPassword] = useState(
        location.state?.password || ""
    );
    const [showPassword, setShowPassword] = useState(false);

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);

    const [aiLoading, setAiLoading] = useState(false);

    const [aiSuggestion, setAiSuggestion] = useState("");

    const [copiedIndex, setCopiedIndex] = useState(null);


    const analyzePassword = async () => {
        if (!password) {
            alert("Please enter a password.");
            return;
        }

        setLoading(true);
        setAiSuggestion("");

        try {
            const response = await API.post("/analyze/", {
                password,
            });

            setResult(response.data);
        } catch (err) {
            console.log(err);
            alert("Failed to analyze password.");
        }

        setLoading(false);
    };

    useEffect(() => {

        if (location.state?.password) {

            analyzePassword();

        }

    }, []);

    const getAISuggestion = async () => {
        setAiLoading(true);

        try {
            const response = await API.post("/gemini/", {
                password,
            });

            setAiSuggestion(response.data);
        } catch (err) {
            console.log(err);
            alert("Failed to generate AI suggestion.");
        }

        setAiLoading(false);
    };

    const getStrengthColor = (strength) => {
        switch (strength) {
            case "Very Weak":
                return "bg-red-500";
            case "Weak":
                return "bg-orange-500";
            case "Medium":
                return "bg-yellow-500";
            case "Strong":
                return "bg-green-500";
            case "Very Strong":
                return "bg-emerald-600";
            default:
                return "bg-gray-400";
        }
    };

    return (
        <div className="min-h-screen bg-[#F8F7F5]">

            <div className="max-w-5xl mx-auto py-16 px-6">

                <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-10">

                    <div className="flex items-center gap-3 mb-8">

                        <Lock className="text-slate-700" size={32} />

                        <h1 className="text-4xl font-bold text-slate-800">
                            Password Analyzer
                        </h1>

                    </div>

                    {/* Password */}

                    <div className="relative">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl px-5 py-4 pr-14 text-lg focus:outline-none focus:ring-2 focus:ring-slate-700"
                        />

                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-5 top-4"
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>

                    </div>

                    <button
                        onClick={analyzePassword}
                        className="mt-6 bg-slate-800 hover:bg-black text-white px-8 py-3 rounded-xl transition"
                    >
                        {loading ? "Analyzing..." : "Analyze Password"}
                    </button>

                    {result && (
                        <>

                            {/* Strength */}

                            <div className="mt-10">

                                <div className="flex justify-between mb-2">

                                    <h2 className="font-semibold text-lg">
                                        Password Strength
                                    </h2>

                                    <span
                                        className={`text-white px-4 py-1 rounded-full ${getStrengthColor(
                                            result.strength
                                        )}`}
                                    >
                                        {result.strength}
                                    </span>

                                </div>

                                <div className="w-full bg-gray-200 rounded-full h-3">

                                    <div
                                        className={`${getStrengthColor(
                                            result.strength
                                        )} h-3 rounded-full`}
                                        style={{ width: `${result.score}%` }}
                                    ></div>

                                </div>

                            </div>

                            {/* Analysis */}

                            <div className="grid md:grid-cols-3 gap-5 mt-8">

                                <div className="bg-gray-50 rounded-xl p-5">

                                    <h3 className="font-semibold">
                                        Score
                                    </h3>

                                    <p className="text-2xl mt-2">
                                        {result.score}/100
                                    </p>

                                </div>

                                <div className="bg-gray-50 rounded-xl p-5">

                                    <h3 className="font-semibold">
                                        Entropy
                                    </h3>

                                    <p className="text-2xl mt-2">
                                        {result.entropy}
                                    </p>

                                </div>

                                <div className="bg-gray-50 rounded-xl p-5">

                                    <h3 className="font-semibold">
                                        Crack Time
                                    </h3>

                                    <p className="text-xl mt-2">
                                        {result.crack_time}
                                    </p>

                                </div>

                            </div>

                            {/* Feedback */}

                            <div className="mt-10">

                                <h2 className="text-2xl font-bold mb-5">
                                    Feedback
                                </h2>

                                <div className="bg-gray-50 rounded-xl p-6">

                                    <ul className="space-y-3">

                                        {result.feedback.map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex items-center gap-3"
                                            >
                                                <ShieldAlert className="text-orange-500" size={18} />

                                                {item}
                                            </li>
                                        ))}

                                    </ul>

                                </div>

                            </div>

                            {/* Breach */}

                            <div className="mt-8">

                                <h2 className="text-2xl font-bold mb-4">
                                    Breach Check
                                </h2>

                                <div className="bg-gray-50 rounded-xl p-6 flex items-center gap-4">

                                    {result.breach.breached ? (
                                        <ShieldAlert className="text-red-500" />
                                    ) : (
                                        <ShieldCheck className="text-green-600" />
                                    )}

                                    <p>
                                        {result.breach.message}
                                    </p>

                                </div>

                            </div>

                            {/* AI */}

                            <button
                                onClick={getAISuggestion}
                                className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl flex items-center gap-2"
                            >
                                <Sparkles size={20} />

                                {aiLoading ? "Generating..." : "AI Suggestion"}
                            </button>

                            {aiSuggestion && (

                                <div className="mt-10 rounded-3xl border border-gray-200 shadow-xl overflow-hidden">

                                    {/* Header */}

                                    <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white p-6">

                                        <div className="flex justify-between items-center">

                                            <div>

                                                <h2 className="text-3xl font-bold flex items-center gap-3">

                                                    <Sparkles />

                                                    AI Security Assistant

                                                </h2>

                                                <p className="text-gray-300 mt-2">

                                                    Powered by Google Gemini

                                                </p>

                                            </div>

                                            <span className="bg-white/20 px-4 py-2 rounded-full">

                                                {aiSuggestion.strength}

                                            </span>

                                        </div>

                                    </div>

                                    <div className="bg-white p-8 space-y-8">

                                        {/* Summary */}

                                        <div>

                                            <h3 className="text-xl font-bold mb-3">

                                                🔒 Summary

                                            </h3>

                                            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">

                                                {aiSuggestion.summary}

                                            </div>

                                        </div>

                                        {/* Problems */}

                                        <div>

                                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">

                                                <ShieldAlert className="text-red-500" />

                                                Problems Found

                                            </h3>

                                            <div className="space-y-3">

                                                {aiSuggestion.problems.map((item, index) => (

                                                    <div
                                                        key={index}
                                                        className="border-l-4 border-red-500 bg-red-50 rounded-lg p-4"
                                                    >

                                                        {item}

                                                    </div>

                                                ))}

                                            </div>

                                        </div>

                                        {/* Recommendations */}

                                        <div>

                                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">

                                                <ShieldCheck className="text-green-600" />

                                                Recommendations

                                            </h3>

                                            <div className="space-y-3">

                                                {aiSuggestion.recommendations.map((item, index) => (

                                                    <div
                                                        key={index}
                                                        className="border-l-4 border-green-500 bg-green-50 rounded-lg p-4"
                                                    >

                                                        {item}

                                                    </div>

                                                ))}

                                            </div>

                                        </div>

                                        {/* Better Passwords */}

                                        <div>

                                            <h3 className="text-xl font-bold mb-5 flex items-center gap-2">

                                                <KeyRound className="text-yellow-600" />

                                                Better Passwords

                                            </h3>

                                            <div className="space-y-3">

                                                {aiSuggestion.better_passwords.map((pwd, index) => (

                                                    <div
                                                        key={index}
                                                        className="flex justify-between items-center border rounded-xl p-4 bg-gray-50 hover:bg-gray-100 transition"
                                                    >

                                                        <span className="font-mono text-lg">

                                                            {pwd}

                                                        </span>

                                                        <button

                                                            onClick={() => {
                                                                navigator.clipboard.writeText(pwd);

                                                                setCopiedIndex(index);

                                                                setTimeout(() => {

                                                                    setCopiedIndex(null);

                                                                }, 2000);

                                                            }}

                                                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"

                                                        >

                                                            {

                                                                copiedIndex === index

                                                                    ?

                                                                    <>

                                                                        <Check size={18} />

                                                                        Copied

                                                                    </>

                                                                    :

                                                                    <>

                                                                        <Copy size={18} />

                                                                        Copy

                                                                    </>

                                                            }

                                                        </button>

                                                    </div>

                                                ))}

                                            </div>

                                        </div>

                                        {/* Tip */}

                                        <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-6">

                                            <div className="flex gap-3">

                                                <Lightbulb className="text-yellow-500" />

                                                <div>

                                                    <h3 className="font-bold">

                                                        Security Tip

                                                    </h3>

                                                    <p className="mt-2">

                                                        {aiSuggestion.security_tip}

                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            )}

                        </>
                    )}

                </div>

            </div>

        </div>
    );
}

export default Analyzer;