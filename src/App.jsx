import { useState } from "react";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [msg, setMsg] = useState("");

  const calculateBMI = () => {
    if (height === "" || weight === "") {
      setMsg("Please enter valid height and weight");
      setBmi(null);
      return;
    }

    const h = height / 100; // cm → m
    const bmiValue = (weight / (h * h)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setMsg("Underweight");
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setMsg("Normal weight");
    else if (bmiValue >= 25 && bmiValue < 29.9) setMsg("Overweight");
    else setMsg("Obese");
  };

  return (
    <div className="container">
      <h2>BMI Calculator</h2>
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={e => setHeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={e => setWeight(e.target.value)}
      />
      <button onClick={calculateBMI}>Calculate</button>

      {bmi !== null && (
        <div className="result">
          <h4>Your BMI: {bmi}</h4>
          <p>{msg}</p>
        </div>
      )}
    </div>
  );
}

export default App;
