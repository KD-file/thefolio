import React, { useState } from "react";

const AboutPage = () => {
  // Quiz State logic - track current question and message
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizMessage, setQuizMessage] = useState("");
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [answered, setAnswered] = useState(false);

  // Quiz questions array
  const questions = [
    {
      question: "What is the best-selling video game of all time?",
      options: ["Minecraft", "GTA V", "Tetris"],
      correct: "A",
      hint: "It involves building with blocks.",
      fact: "Minecraft has sold over 300 million copies worldwide!",
    },
    {
      question: "Which company created the PlayStation console?",
      options: ["Microsoft", "Nintendo", "Sony"],
      correct: "C",
      hint: "They also make electronics like TVs and cameras.",
      fact: "The first PlayStation was released in 1994 and revolutionized gaming!",
    },
    {
      question: "What year was the first Super Mario Bros. game released?",
      options: ["1983", "1985", "1987"],
      correct: "B",
      hint: "It was released during the golden age of arcade games.",
      fact: "Super Mario Bros. was released in 1985 and saved the video game industry!",
    },
    {
      question: "Which game features characters like Pikachu and Charizard?",
      options: ["Digimon", "Pokémon", "Yugioh"],
      correct: "B",
      hint: "Gotta catch 'em all!",
      fact: "Pokémon is the highest-grossing media franchise of all time!",
    },
    {
      question: "What does 'RPG' stand for in gaming?",
      options: ["Rapid Player Game", "Role-Playing Game", "Real Play Gaming"],
      correct: "B",
      hint: "You create a character and go on adventures.",
      fact: "The first RPG was Dungeons & Dragons, created in 1974!",
    },
  ];

  const handleQuiz = (answer, questionIndex) => {
    if (answered) return; // Prevent answering twice

    const question = questions[questionIndex];
    setAnswered(true);

    if (answer === question.correct) {
      setQuizMessage(`✅ Correct! ${question.fact}`);
      setScore(score + 1);
    } else {
      setQuizMessage(`❌ Not quite! Hint: ${question.hint}`);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setQuizMessage("");
      setAnswered(false);
    } else {
      setShowScore(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestion(0);
    setQuizMessage("");
    setScore(0);
    setShowScore(false);
    setAnswered(false);
  };

  const currentQ = questions[currentQuestion];

  return (
    <main>
      <section className="section">
        <h1>What I Love About Gaming</h1>
        <p>Gaming is more than just a hobby for me—it is a way to</p>
        <p>relax, express creativity, and challenge myself. I especially</p>
        <p>love games that require reflexes and tactics and allow</p>
        <p>multiplayer experiences with friends.</p>

        <div
          style={{
            display: "flex",
            gap: "40px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1", minWidth: "300px" }}>
            <h2>How it Started</h2>
            <p>I've always been fascinated by how digital worlds are built.</p>
            <p>What started as a hobby playing retro games grew into a</p>
            <p>deep interest in competitive play and game design.</p>
          </div>

          <div
            style={{
              flex: "1",
              minWidth: "300px",
              alignSelf: "flex-start",
              marginTop: "-160px",
            }}
          >
            <img
              src="/assets/tropa.png"
              alt="My Gaming Setup"
              style={{ width: "100%", borderRadius: "15px" }}
            />
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{
          background: "var(--card-color)",
          margin: "0 10%",
          borderRadius: "15px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "40px",
            alignItems: "center",
            flexWrap: "wrap-reverse",
          }}
        >
          <div style={{ flex: "1", minWidth: "300px" }}>
            <img
              src="/assets/journey.png"
              alt="Game Design"
              style={{ width: "100%", borderRadius: "15px" }}
            />
          </div>
          <div style={{ flex: "1", minWidth: "300px", padding: "20px" }}>
            <h2>My Journey with Gaming</h2>
            <p>
              I started playing games at a young age and slowly explored
              different genres.
            </p>
            <p>1. Started playing casual mobile games</p>
            <p>2. Explored different genres</p>
            <p>3. Learned teamwork</p>
            <p>4. Improved problem-solving skills</p>
            <p>5. Became passionate about gaming culture</p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUIZ SECTION - 5 Questions */}
      <section className="section" style={{ textAlign: "center" }}>
        <h2>🎮 Test Your Gaming Knowledge</h2>

        {!showScore ? (
          <>
            {/* Question Progress */}
            <div
              style={{
                marginBottom: "20px",
                fontWeight: "Bold",
              }}
            >
              <span
                style={{
                  background: "var(--accent-color)",
                  padding: "5px 15px",
                  borderRadius: "20px",
                  fontSize: "17px",
                  color: "white",
                }}
              >
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <p style={{ marginTop: "10px", color: "var(--muted-text)" }}>
                Score: {score}/{questions.length}
              </p>
            </div>

            {/* Current Question */}
            <h3 style={{ marginBottom: "20px", fontSize: "1.3rem" }}>
              {currentQ.question}
            </h3>

            {/* Options Buttons */}
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                justifyContent: "center",
                gap: "15px",
                flexWrap: "wrap",
              }}
            >
              <button
                className="theme-toggle"
                onClick={() => handleQuiz("A", currentQuestion)}
                disabled={answered}
                style={{ opacity: answered ? 0.6 : 1, fontSize: "15px" }}
              >
                A) {currentQ.options[0]}
              </button>
              <button
                className="theme-toggle"
                onClick={() => handleQuiz("B", currentQuestion)}
                disabled={answered}
                style={{ opacity: answered ? 0.6 : 1, fontSize: "15px" }}
              >
                B) {currentQ.options[1]}
              </button>
              <button
                className="theme-toggle"
                onClick={() => handleQuiz("C", currentQuestion)}
                disabled={answered}
                style={{ opacity: answered ? 0.6 : 1, fontSize: "15px" }}
              >
                C) {currentQ.options[2]}
              </button>
            </div>

            {/* Feedback Message */}
            {quizMessage && (
              <p
                style={{
                  marginTop: "20px",
                  fontWeight: "bold",
                  color: quizMessage.includes("Correct")
                    ? "#10b981"
                    : "var(--accent-color)",
                }}
              >
                {quizMessage}
              </p>
            )}

            {/* Next Button */}
            {answered && (
              <button
                onClick={handleNextQuestion}
                className="theme-toggle"
                style={{
                  marginTop: "20px",
                  background: "#10b981",
                  padding: "10px 30px",
                }}
              >
                {currentQuestion + 1 === questions.length
                  ? "See Results →"
                  : "Next Question →"}
              </button>
            )}
          </>
        ) : (
          /* Score Results */
          <div>
            <h3>🎉 Quiz Complete! 🎉</h3>
            <p style={{ fontSize: "1.5rem", marginTop: "20px" }}>
              Your Score:{" "}
              <strong style={{ color: "var(--accent-color)" }}>{score}</strong>{" "}
              / {questions.length}
            </p>
            <p style={{ marginTop: "10px", color: "var(--muted-text)" }}>
              {score === questions.length
                ? "Perfect! You're a gaming expert! 🏆"
                : score >= 3
                ? "Good job! You know your games well! 🎮"
                : "Keep playing and learning about gaming history! 📚"}
            </p>
            <button
              onClick={handleRestartQuiz}
              className="theme-toggle"
              style={{ marginTop: "20px", padding: "10px 30px" }}
            >
              🔄 Play Again
            </button>
          </div>
        )}
      </section>

      {/* Blockquote Requirement */}
      <blockquote
        style={{
          borderLeft: "5px solid var(--accent-color)",
          padding: "20px",
          margin: "20px 0",
          background: "rgba(56, 189, 248, 0.1)",
          fontStyle: "italic",
        }}
      >
        "Gaming is a medium that allows us to experience lives we never could
        have otherwise."
      </blockquote>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default AboutPage;
