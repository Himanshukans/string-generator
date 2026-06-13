import React, { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [number, setNumber] = useState(true);
  const [capital, setCapital] = useState(true);
  const [small, setSmall] = useState(true);
  const [string, setString] = useState("");
  const [copied, setCopied] = useState(false);

  const copyString = async () => {
    await navigator.clipboard.writeText(string);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  const generateString = useCallback(() => {
    let charPool = "";
    let result = "";
    if (capital) charPool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (small) charPool += "abcdefghijklmnopqrstuvwxyz";
    if (number) charPool += "0123456789";

    if (charPool.length === 0) {
      setString("");
      return;
    }

    for (let i = 0; i < length; i++) {
      let randomString = new Uint32Array(1);
      window.crypto.getRandomValues(randomString);

      let randomIndex = randomString[0] % charPool.length;
      result += charPool.charAt(randomIndex);
    }

    setString(result);
  }, [length, number, capital, small]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-amber-200 flex justify-center items-center p-4">
      <div className="bg-white/80 backdrop-blur-md border border-slate-100 shadow-2xl p-6 md:p-8 w-full max-w-lg rounded-2xl transition-all">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent tracking-wide">
            String Generator
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Self generated custom strings
          </p>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Generated String
          </label>
          <div>
            <input
              type="text"
              title="Generated String"
              readOnly
              placeholder="Click GENERATE To Start"
              className="w-full bg-transparent px-3 py-1.5 text-slate-700 font-mono text-base focus:outline-none placeholder-slate-400"
              value={string}
              // onChange={(e) => setString(e.target.value)}
            />
            <button
              onClick={copyString}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg font-medium text-sm transition-all active:scale-95 shadow-sm"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        <div className="space-y-5 bg-slate-100/50 p-4 rounded-xl border border-slate-200 mb-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700">
                Length
              </label>
              {/* <span className="text-xs bg-emerald-100 px-2 py-0.5 rounded-md font-mono font-bold">
                {length}
              </span> */}
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="4"
                max="32"
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                title="Length Slider"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
              />
              <input
                type="number"
                className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-center font-mono text-sm text-slate-700 focus:outline-none focus:border-emerald-500"
                title="Length"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
              />
            </div>
          </div>

          <hr className="border-slate-300/60" />

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Include Characters
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex items-center gap-3 bg-white border border-slate-200 hover:border-emerald-300 p-3 rounded-xl cursor-pointer transition-all select-none hover:shadow-sm">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                  title="number"
                  checked={number}
                  onChange={(e) => setNumber(e.target.checked)}
                />
                <span className="text-sm font-medium text-slate-600">
                  Number
                </span>
              </label>

              <label className="flex items-center gap-3 bg-white border border-slate-200 hover:border-emerald-300 p-3 rounded-xl cursor-pointer transition-all select-none hover:shadow-sm">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                  title="UPPERCASE"
                  checked={capital}
                  onChange={(e) => setCapital(e.target.checked)}
                />
                <span className="text-sm font-medium text-slate-600">
                  Capital
                </span>
              </label>

              <label className="flex items-center gap-3 bg-white border border-slate-200 hover:border-emerald-300 p-3 rounded-xl cursor-pointer transition-all select-none hover:shadow-sm">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                  title="lowercase"
                  checked={small}
                  onChange={(e) => setSmall(e.target.checked)}
                />
                <span className="text-sm font-medium text-slate-600">
                  Small
                </span>
              </label>
            </div>
          </div>
        </div>

        <button
          onClick={generateString}
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3 px-4 rounded-xl shadow-md shadow-emerald-600/10 transition-all transform active:scale-[0.98]"
        >
          Generate
        </button>
      </div>
    </div>
  );
}

export default App;
