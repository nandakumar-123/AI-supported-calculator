import React, { useState } from "react";
import Calculator from "./components/Calculator";
import AIExplain from "./components/AIExplain";

const App = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-900 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid gap-6 lg:grid-cols-2">
        {/* Left: Calculator */}
        <Calculator
          expression={expression}
          setExpression={setExpression}
          result={result}
          setResult={setResult}
        />

        {/* Right: AI Explain */}
        <AIExplain expression={expression} result={result} />
      </div>
    </div>
  );
};

export default App;
