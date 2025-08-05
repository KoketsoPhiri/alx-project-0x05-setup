import ImageCard from "@/components/common/ImageCard";
import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    setIsLoading(true);

    try {
      const resp = await fetch('/api/generate-image', {
        method: 'POST',
        body: JSON.stringify({
          prompt
        }),
        headers: {
          'Content-type': 'application/json'
        }
      });

      if (!resp.ok) {
        // You can add more specific error handling here
        throw new Error("Failed to generate image.");
      }

      const data = await resp.json();

      // Update the imageUrl state with the URL from the response
      setImageUrl(data.message);

    } catch (error) {
      console.error("Error generating image:", error);
      // Handle the error in the UI, e.g., show an error message
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        <div className="w-full max-w-md">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
          />
          <button
            onClick={handleGenerateImage}
            disabled={isLoading} // Disable the button while loading
            className={`w-full p-3 text-white rounded-lg transition duration-200 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {
              isLoading ? "Loading..." : "Generate Image"
            }
          </button>
        </div>

        {/* Display the ImageCard component when imageUrl is available */}
        {imageUrl && <ImageCard action={() => {}} imageUrl={imageUrl} prompt={prompt} />}
      </div>
    </div>
  );
};

export default Home;

