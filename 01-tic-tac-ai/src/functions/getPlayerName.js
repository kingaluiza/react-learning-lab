const callGeminiAPI = async (prompt, retries = 3, delay = 1000) => {
  // Get API credentials from environment variables
  const apiKey = import.meta.env.VITE_AI_API_KEY;
  const baseUrl = import.meta.env.VITE_AI_BASE_URL;

  // Construct the full API URL with the key
  const apiUrl = `${baseUrl}?key=${apiKey}`;

  // Check if API key is available
  if (!apiKey) {
    console.error("VITE_AI_API_KEY is not defined in .env file");
    return "API key not configured. Please check your .env file.";
  }

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const result = await response.json();

      if (
        result.candidates &&
        result.candidates.length > 0 &&
        result.candidates[0].content.parts.length > 0
      ) {
        return result.candidates[0].content.parts[0].text
          .replace(/["*]/g, "")
          .trim();
      } else {
        throw new Error("Invalid API response structure");
      }
    } catch (error) {
      console.error(`API call attempt ${i + 1} failed:`, error);
      if (i === retries - 1) {
        return "Sorry, the AI is taking a nap. Please try again later.";
      }
      await new Promise((res) => setTimeout(res, delay * Math.pow(2, i)));
    }
  }
};

// Export the function as default
export default callGeminiAPI;
