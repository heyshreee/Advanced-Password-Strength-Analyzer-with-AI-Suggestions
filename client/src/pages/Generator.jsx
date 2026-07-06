import { useState } from "react";
import { Copy, RefreshCw, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Generator() {
    const [length, setLength] = useState(16);

    const [uppercase, setUppercase] = useState(true);
    const [lowercase, setLowercase] = useState(true);
    const [numbers, setNumbers] = useState(true);
    const [symbols, setSymbols] = useState(true);

    const [password, setPassword] = useState("");

    const [copied, setCopied] = useState(false);

    const navigate = useNavigate();

    const generatePassword = () => {

        let chars = "";

        if (uppercase)
            chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        if (lowercase)
            chars += "abcdefghijklmnopqrstuvwxyz";

        if (numbers)
            chars += "0123456789";

        if (symbols)
            chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

        if (!chars) {
            alert("Select at least one option.");
            return;
        }

        let pass = "";

        for (let i = 0; i < length; i++) {

            pass += chars.charAt(
                Math.floor(Math.random() * chars.length)
            );

        }

        setPassword(pass);
    };

    const copyPassword = () => {

        navigator.clipboard.writeText(password);

        setCopied(true);

        setTimeout(() => {

            setCopied(false);

        }, 2000);

    };

    return (

        <div className="min-h-screen bg-[#F8F7F5]">

            <div className="max-w-3xl mx-auto py-16">

                <div className="bg-white rounded-3xl shadow-lg  p-10">

                    <h1 className="text-4xl font-bold text-slate-800 mb-8">

                        Password Generator

                    </h1>

                    {/* Password */}

                    <div className="flex gap-3">

                        <input
                            value={password}
                            readOnly
                            placeholder="Generated Password"
                            className="flex-1 border rounded-xl px-5 py-4 font-mono text-lg"
                        />

                        <button
                            onClick={copyPassword}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl"
                        >

                            {copied ?

                                <Check />

                                :

                                <Copy />

                            }

                        </button>

                    </div>

                    {/* Length */}

                    <div className="mt-8">

                        <label className="font-semibold">

                            Password Length

                        </label>

                        <input
                            type="range"
                            min="8"
                            max="32"
                            value={length}
                            onChange={(e) => setLength(e.target.value)}
                            className="w-full mt-3"
                        />

                        <p className="mt-2">

                            {length} Characters

                        </p>

                    </div>

                    {/* Options */}

                    <div className="grid grid-cols-2 gap-5 mt-8">

                        <label>

                            <input
                                type="checkbox"
                                checked={uppercase}
                                onChange={() => setUppercase(!uppercase)}
                            />

                            <span className="ml-2">

                                Uppercase

                            </span>

                        </label>

                        <label>

                            <input
                                type="checkbox"
                                checked={lowercase}
                                onChange={() => setLowercase(!lowercase)}
                            />

                            <span className="ml-2">

                                Lowercase

                            </span>

                        </label>

                        <label>

                            <input
                                type="checkbox"
                                checked={numbers}
                                onChange={() => setNumbers(!numbers)}
                            />

                            <span className="ml-2">

                                Numbers

                            </span>

                        </label>

                        <label>

                            <input
                                type="checkbox"
                                checked={symbols}
                                onChange={() => setSymbols(!symbols)}
                            />

                            <span className="ml-2">

                                Symbols

                            </span>

                        </label>

                    </div>

                    {/* Buttons */}

                    <div className="mt-10 flex flex-col sm:flex-row gap-4">

                        {/* Generate Button */}

                        <button
                            onClick={generatePassword}
                            className="flex-1 bg-slate-800 hover:bg-black text-white py-4 rounded-xl flex justify-center items-center gap-3 transition"
                        >
                            <RefreshCw size={20} />
                            Generate Password
                        </button>

                        {/* Analyze Button */}

                        <button
                            onClick={() => {

                                if (!password) {
                                    alert("Generate a password first.");
                                    return;
                                }

                                navigate("/analyzer", {
                                    state: {
                                        password: password,
                                    },
                                });

                            }}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl flex justify-center items-center gap-3 transition"
                        >
                            🔍 Analyze Password
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Generator;