import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from '../components/NavBar';
import ChordContainer from '../components/ChordContainer';
import "../styles/Learn/LearnPage.css"
import api from "../api";

function LearnPage() {
  let [lookUserData, setLookUserData] = useState([]);
  let [listenUserData, setListenUserData] = useState([]);
  const location = useLocation();
  const gameChords = [
    ["A", "C", "G", "E", "D"],
    ["Em", "Dm", "Am"],
    ["E5", "G5", "A5", "C5", "D5"],
    ["A7", "D7", "E7", "G7"],
    ["Cmaj7", "Dmaj7", "Emaj7", "Gmaj7"],
    ["Cadd9", "Dadd9", "Eadd9", "Gadd9"],
  ];
  const chordsNames = [
    "Open Chords",
    "Minor Chords",
    "Power Chords",
    "Dominant 7th Chords",
    "Major 7th Chords",
    "Add9 Chords",
  ]
  const lookCount = Math.min(chordsNames.length, gameChords.length, lookUserData?.length || 0);
  const listenCount = Math.min(chordsNames.length, gameChords.length, listenUserData?.length || 0);
  async function fetchUserGames() {
    api.get("/api/look-games/")
    .then(response => {
      console.log(response.data);
      setLookUserData(response.data);
    })
    .catch(error => {
      console.error("Error fetching games:", error);
    });
    api.get("/api/listen-games/")
    .then(response => {
      console.log(response.data);
      setListenUserData(response.data);
    })
    .catch(error => {
      console.error("Error fetching games:", error);
    });
  }
  useEffect(()=> {
    fetchUserGames();
  }, [location.key])
  return (
    <div className='game-body-container'>
      <NavBar />
      <h1 className='learn-title'>Looking Learning</h1>
      <div className="learn-chords-container">
        
        {lookCount > 0 && (
          Array.from({ length: lookCount }).map((_, index) => (
            <ChordContainer
              key={lookUserData[index]?.id ?? `look-${index}`}
              title={chordsNames[index]}
              topScore = {lookUserData[index]?.topScore ?? 0}
              chords = {gameChords[index]}
              gameNumber = {index}
              gameId = {lookUserData[index]?.id}
              type = {"look"}
            />
          ))
        )}
{/*         
        <ChordContainer 
          title="Add9 Chords"
          star = {userData[5].topScore}
          topScore = {userData[5].topScore}
          chords = {["Cadd9", "Dadd9", "Eadd9", "Gadd9"]}
          gameNumber = {0}
        /> */}
      </div>
      <h1 className='learn-title'>Listen Learning</h1>
      <div className="learn-chords-container">
        {listenCount > 0 && (
          Array.from({ length: listenCount }).map((_, index) => (
            <ChordContainer
              key={listenUserData[index]?.id ?? `listen-${index}`}
              title={chordsNames[index]}
              topScore = {listenUserData[index]?.topScore ?? 0}
              chords = {gameChords[index]}
              gameNumber = {index}
              gameId = {listenUserData[index]?.id}
              type = {"listen"}
            />
          ))
        )}
      </div>
    </div>
  );
}
export default LearnPage;