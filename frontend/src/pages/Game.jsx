import { useState, useEffect, useRef } from "react";
import LearningSection from "../components/LearningSection";
import GameOverSection from "../components/GameOverSection";
import { useParams } from "react-router-dom";
import { use } from "react";
import "../styles/Learn/GamePage.css"
import { MdOutlineTimer } from "react-icons/md";
import NavBar from "../components/NavBar";
import api from "../api";
import { ACCESS_TOKEN } from "../constants";
function Game() {
  const gameChords = [
    ["A", "C", "G", "E", "D"],
    ["Em", "Dm", "Am"],
    ["E5", "G5", "A5", "C5", "D5"],
    ["A7", "D7", "E7", "G7"],
    ["Cmaj7", "Dmaj7", "Emaj7", "Gmaj7"],
    ["Cadd9", "Dadd9", "Eadd9", "Gadd9"],
  ];
  const startTime = 10;
  const [timeLeft, setTimeLeft] = useState(startTime);
  const [isPaused, setIsPaused] = useState(true);
  const [isLearning, setIsLearning] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [optionChosen, setOptionChosen] = useState(false);
  const { gameType, gameNumber, gameId } = useParams();
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const endTimeRef = useRef(null);
  const intervalRef = useRef(null);
  const isPausedRef = useRef(isPaused);
  const scoreRef = useRef(0);
  const audioRef = useRef(null);
  const [buttonOptions, setButtonOptions] = useState([]);
  const [chosenChordPosition, setChosenChordPosition] = useState(null);
  const chordImagePath = `/src/assets/chords/${gameChords[gameNumber][chosenChordPosition]}_Chord.svg`;

  // Keep the paused ref updated
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Keep the score ref updated
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  // Function to play chord audio
  function playChordAudio(chordName) {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    const audioPath = `/src/assets/chords/Audio/${chordName}_Chord.mp3`;
    audioRef.current = new Audio(audioPath);
    audioRef.current.play().catch(error => {
      console.error("Error playing audio:", error);
    });
  }

  useEffect(()=>{
    const fetchData = async () =>{
      try {
        const response = await api.get(`/api/look-games/${gameId}/`);
        setHighScore(response.data.topScore);
      } catch (error) {
        console.error("Error fetching game data:", error);
      }
    }
    fetchData();
  }, [gameId])
  async function updateUserData(currentScore) {
    const url = gameType == "look" ? `look-games` : `listen-games`;
    try {
      console.log(currentScore);
      const response = await api.put(`/api/${url}/${gameId}/`, {
        topScore: currentScore,
      });
      console.log("Game updated successfully:", response.data);
    } catch (error) {
      console.error("Error updating game data:", error);
    }
  }
  useEffect(() => {
    if (isGameOver) return;

    endTimeRef.current = Date.now() + timeLeft * 1000;

    intervalRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        const remaining = Math.max(0, (endTimeRef.current - Date.now()) / 1000);
        setTimeLeft(remaining);

        if (remaining <= 0) {
          clearInterval(intervalRef.current);
          GameOver();
        }
      }
    }, 100);

    return () => clearInterval(intervalRef.current);
  }, [isGameOver, isPaused]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  function chooseChord(){
      const correctChordIndex = chosenChordPosition != null 
    ? GetRandomNumber(0, gameChords[gameNumber].length, [chosenChordPosition]) 
    : GetRandomNumber(0, gameChords[gameNumber].length);

    const randomIndex1 = GetRandomNumber(0, gameChords[gameNumber].length, [correctChordIndex]);
    const randomIndex2 = GetRandomNumber(0, gameChords[gameNumber].length, [correctChordIndex, randomIndex1]);

    setButtonOptions(shuffleArray([correctChordIndex, randomIndex1, randomIndex2]));
    setChosenChordPosition(correctChordIndex);

    const chordName = gameChords[gameNumber][correctChordIndex];
    playChordAudio(chordName);
  }

  function resumeGame() {
    setIsLearning(false);
    endTimeRef.current = Date.now() + timeLeft * 1000;
    setIsPaused(false);
    if(chosenChordPosition == null){
      chooseChord();
    }
  }
  function GameOver(){
    const currentScore = scoreRef.current;
    console.log(`Running Game Over ${currentScore} ${highScore}`);
    if(currentScore > highScore) {
      console.log("Higher Score Found");

      updateUserData(currentScore);
      setHighScore(currentScore);
    }
    setIsLearning(false);
    setIsGameOver(true);
  }
  function pauseGame() {
    setIsPaused(true);
  }

  function addTime(extraSeconds) {
    endTimeRef.current += extraSeconds * 1000;
  }
  function removeTime(extraSeconds) {
    endTimeRef.current -= extraSeconds * 1000;
  }
  function RestartGame(){
    setScore(0);
    setTimeLeft(startTime);
    setIsGameOver(false);
    setIsLearning(false);
    endTimeRef.current = Date.now() + startTime * 1000;
    setIsPaused(false);
    chooseChord();
  }
  function checkSelection(selection, element){
    if(selection == chosenChordPosition){
      let buttons;
      if(gameType == "look"){
        buttons = document.querySelectorAll(".chord-option");
      }
      else{
        buttons = document.querySelectorAll(".chord-option-listen");
      }
      buttons.forEach((button) => {
        if(button.classList.contains( "incorrect" )) button.classList.remove("incorrect");
      })
      chooseChord();
      addTime(1.2);
      setScore(prev => prev + 1);
    } 
    else{
      if(!optionChosen) setOptionChosen(true);
      if(!element.classList.contains("incorrect")) element.classList.add("incorrect");
      removeTime(1);
    }
  }
  function GetRandomNumber(min, max, exclude = []) {
    min = Math.ceil(min);
    max = Math.floor(max);
    let rand;
    do {
      rand = Math.floor(Math.random() * (max - min)) + min;
    } while (exclude.includes(rand));
    return rand;
  }
  return (
    <>
      <NavBar />
      {isLearning ? (
        <LearningSection
          chords={gameChords[gameNumber]}
          resumeGame={resumeGame}
        />
      ) : ( 
        !isGameOver && (
          <>
            {gameType === "look" ? (
              <>
                <div className="game-page-container">
                  <div className="game-bar-container">
                    <p className="score">{score}</p>
                    <div className="timer-container">
                      <MdOutlineTimer className="timer-icon" />
                      <p className="timer">{timeLeft.toFixed(1).padEnd(4, "0")}</p>
                    </div>
                  </div>
                  <div className="game-container">
                    <img src={chordImagePath} alt="An SVG image" className="chord-image-2" />
                    <div className="chord-options">
                      <button className="chord-option" onClick={(e) => checkSelection(buttonOptions[0], e.currentTarget)}>
                        {gameChords[gameNumber][buttonOptions[0]]}
                      </button>
                      <button className="chord-option" onClick={(e) => checkSelection(buttonOptions[1], e.currentTarget)}>
                        {gameChords[gameNumber][buttonOptions[1]]}
                      </button>
                      <button className="chord-option" onClick={(e) => checkSelection(buttonOptions[2], e.currentTarget)}>
                        {gameChords[gameNumber][buttonOptions[2]]}
                      </button>
                    </div>
                  </div>
                </div>
              </> 
              ) : (
              <>
                <div className="chord-options-listen">
                  <div className="countdown-container">
                    <MdOutlineTimer className="timer-icon" />
                    <p className="timer">{timeLeft.toFixed(1).padEnd(4, "0")}</p>
                  </div>
                  <div className="chord-body-listen">
                    <button className="invisible-button" onClick={(e) => checkSelection(buttonOptions[0], e.currentTarget.querySelector("h2"))}>
                      <div className="chord-container-listen">
                        <img className= "chord-image-option" src={`/src/assets/chords/${gameChords[gameNumber][buttonOptions[0]]}_Chord.svg`} alt="" />
                        <h2 className="chord-option-listen">
                          {gameChords[gameNumber][buttonOptions[0]]}
                        </h2>
                      </div>
                    </button>
                    <button className="invisible-button" onClick={(e) => checkSelection(buttonOptions[1], e.currentTarget.querySelector("h2"))}>
                      <div className="chord-container-listen">
                        <img className= "chord-image-option" src={`/src/assets/chords/${gameChords[gameNumber][buttonOptions[1]]}_Chord.svg`} alt="" />
                        <h2 className="chord-option-listen">
                          {gameChords[gameNumber][buttonOptions[1]]}
                        </h2>
                      </div>
                    </button>
                    <button className="invisible-button" onClick={(e) => checkSelection(buttonOptions[2], e.currentTarget.querySelector("h2"))}>
                      <div className="chord-container-listen">
                        <img className= "chord-image-option" src={`/src/assets/chords/${gameChords[gameNumber][buttonOptions[2]]}_Chord.svg`} alt="" />
                        <h2 className="chord-option-listen">
                          {gameChords[gameNumber][buttonOptions[2]]}
                        </h2>
                      </div>
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )
      )}
      {isGameOver && (
        <GameOverSection
          score={score}
          restartGame={RestartGame}
        />
      )}
    </>
  );
}

export default Game;
