// frontend/src/pages/SplashPage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SplashPage = () => {
  const navigate = useNavigate();
  const [dots, setDots] = useState("");

  useEffect(() => {
    // Typing dots animation logic
    const dotInterval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);

    // Redirect to home after 3.5 seconds
    const timeout = setTimeout(() => {
      navigate("/home");
    }, 3500);

    return () => {
      clearInterval(dotInterval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "var(--bg-color)",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          textAlign: "center",
          animation: "fadeIn 0.5s ease-in-out",
        }}
      >
        <div
          style={{
            fontSize: "80px",
            marginBottom: "20px",
            animation: "bounce 1s ease-in-out infinite",
          }}
        >
          🎮
        </div>
        <h1
          style={{
            fontSize: "2.5rem",
            color: "var(--accent-color)",
            marginBottom: "20px",
          }}
        >
          My Gaming World
        </h1>
        <div
          style={{
            width: "50px",
            height: "50px",
            margin: "20px auto",
            border: "4px solid var(--accent-color)",
            borderTop: "4px solid transparent",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <div
          className="loading-text"
          style={{
            marginTop: "20px",
            fontSize: "1.2rem",
            color: "var(--muted-text)",
          }}
        >
          Loading<span>{dots}</span>
        </div>
      </div>

      {/* Add CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default SplashPage;
