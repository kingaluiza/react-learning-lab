import React, { useState } from "react";
import callGeminiAPI from "./functions/getPlayerName";

function App() {
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateName = async (playerNumber) => {
    setIsLoading(true);
    const prompt =
      "Suggest a single, cool, cosmos related and alien name for a tic-tac-toe player. Just the name, nothing else. Format it as single string. It should have 2 camelcase words and 2 numbers in the end.";
    try {
      const generatedName = await callGeminiAPI(prompt);
      setName(generatedName);
      console.log(generatedName);
    } catch (error) {
      console.error("Error generating name:", error);
      setName("Error generating name");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8">
      <button
        onClick={handleGenerateName}
        disabled={isLoading}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
      >
        {isLoading ? "Generating..." : "Generate Name"}
      </button>
      <p className="text-xl text-fuchsia-700 mt-4">
        {name && `Generated Name: ${name}`}
      </p>
    </div>
  );
}

export default App;
