import React from "react";

const buttons = [
  "C", "⌫", "%", "÷",
  "7", "8", "9", "×",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "=",
];

const Calculator = ({ expression, setExpression, result, setResult }) => {
  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
    } else if (value === "⌫") {
      setExpression(expression.slice(0, -1));
    } else if (value === "=") {
      try {
        const formatted = expression.replace(/×/g, "*").replace(/÷/g, "/");
        const evalResult = eval(formatted); // demo only
        setResult(evalResult);
      } catch {
        setResult("Error");
      }
    } else {
      setExpression(expression + value);
    }
  };

  return (
    <div className="bg-white/10 rounded-2xl p-6">
      <div className="mb-4">
        <div className="text-white/60 text-xs uppercase">Expression</div>
        <div className="text-white text-lg min-h-[40px]">{expression || "0"}</div>
        <div className="h-px bg-white/10 my-3"></div>
        <div className="text-white/60 text-xs uppercase">Result</div>
        <div className="text-white text-lg min-h-[40px]">{result || "0"}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={() => handleClick(btn)}
            className={`py-4 rounded-xl text-white font-semibold bg-white/10 hover:bg-white/20 transition ${
              btn === "=" ? "col-span-1 bg-indigo-600 hover:bg-indigo-700" : ""
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
