import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import './Main.css';
import { generateContent } from '../geminiService/geminiService'; // Import the service

const Main = () => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse(""); // Clear previous response
    try {
      const geminiResponse = await generateContent(input);
      setResponse(geminiResponse);
    } catch (error) {
      console.error("Failed to fetch Gemini response:", error);
      setResponse("Oops! Something went wrong while fetching the response.");
    } finally {
      setLoading(false);
      setInput(""); // Clear input after sending
    }
  };

  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>

      <div className="main-container">
        <div className="greet">
          <p><span>Hello , Akash </span></p>
          <p>How can I help you Today ? </p>
        </div>

        {/* Display response here */}
        {response && (
          <div className="response-area">
            <h3>Gemini's Response:</h3>
            <p>{response}</p>
          </div>
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="loading-indicator">
            <p>Thinking...</p>
          </div>
        )}

        {/* Existing cards and main-bottom sections */}
        <div className="cards">
            {/* ... your card content ... */}
        </div>

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder='Enter a prompt here '
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
            />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              <img src={assets.send_icon} alt="" onClick={handleSend} />
            </div>
          </div>
          <p className="bottom-info">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repellat temporibus totam dolore distinctio ad? Saepe suscipit alias laboriosam vel! Quisquam.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;