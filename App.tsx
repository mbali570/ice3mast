import React, { useState } from "react";

const App: React.FC = () => {
  const [age, setAge] = useState<string>("");
  const [showMovieScreen, setShowMovieScreen] = useState(false);
  const [movieChoice, setMovieChoice] = useState<string>("");

  const checkAge = () => {
    const ageNum = parseInt(age);
    if (age === "" || isNaN(ageNum) || ageNum < 0) {
      alert("Please enter a valid number.");
      return;
    }
    if (ageNum < 18) {
      alert("You must be 18 or older.");
    } else if (ageNum <= 21) {
      alert("You are between 18 and 21. No movie selection available.");
    } else {
      setShowMovieScreen(true);
    }
  };

  const chooseMovie = () => {
    const choiceNum = parseInt(movieChoice);
    if (movieChoice === "" || isNaN(choiceNum)) {
      alert("Please enter a valid number.");
      return;
    }
    if (choiceNum >= 1 && choiceNum <= 5) {
      alert("You chose movie option " + choiceNum + ". Enjoy!");
    } else {
      alert("Invalid choice. Please enter a number between 1 and 5.");
    }
  };

  return (
    <div>
      <h2>Movie App</h2>
      {!showMovieScreen ? (
        <div id="ageScreen">
          <label>Enter your age:</label>
          <input
            type="number"
            min="0"
            value={age}
            onChange={e => setAge(e.target.value)}
          />
          <button onClick={checkAge}>Submit</button>
        </div>
      ) : (
        <div id="movieScreen">
          <p>Choose a movie (1–5):</p>
          <ol>
            <li>Action</li>
            <li>Comedy</li>
            <li>Drama</li>
            <li>Sci-Fi</li>
            <li>Horror</li>
          </ol>
          <input
            type="number"
            min="1"
            max="5"
            value={movieChoice}
            onChange={e => setMovieChoice(e.target.value)}
          />
          <button onClick={chooseMovie}>Submit</button>
        </div>
      )}
    </div>
  );
};

export default App;