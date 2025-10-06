import { useState } from "react";
import ColorPicker from "./components/ColorPicker";

function App() {

  const [color, setColor] = useState("text-black");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5F5F0] font-sans p-6">
      <h1 className={`text-5xl font-bold mb-6 ${color}`}>I'm Nishith Raval </h1>
      <ColorPicker setColor={setColor} />
    </div>
  );
}

export default App; 