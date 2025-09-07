import React, { useEffect, useState, useRef } from "react";
import "../../styles/Tuner.css";
const tunings = {
    'Standard': [['E2', 82.41], ['A2', 110.00], ['D3', 146.83], ['G3', 196.00], ['B3', 246.94], ['E4', 329.63]],
    'Drop D': [['D2', 73.42], ['A2', 110.00], ['D3', 146.83], ['G3', 196.00], ['B3', 246.94], ['E4', 329.63]],
    'Open G': [['D2', 73.42], ['G2', 98.00], ['D3', 146.83], ['G3', 196.00], ['B3', 246.94], ['D4', 293.66]],
    'Open D': [['D2', 73.42], ['A2', 110.00], ['D3', 146.83], ['F#3', 184.997], ['A3', 220.00], ['D4', 293.66]],
    'Open C': [['C2', 65.41], ['G2', 98.00], ['C3', 130.81], ['E3', 164.81], ['G3', 196.00], ['C4', 261.63]]
};
const noteNames = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];
// Generate chromatic scale once
const guitarFrequencies = (() => {
  const frequencies = [];
  const A4 = 440.0;


  for (let octave = 0; octave <= 8; octave++) {
    for (let noteIndex = 0; noteIndex < 12; noteIndex++) {
      const midiNote = octave * 12 + noteIndex;
      const frequency = A4 * Math.pow(2, (midiNote - 69) / 12);
      if (frequency >= 60 && frequency <= 1400) {
        frequencies.push([`${noteNames[noteIndex]}${octave}`, frequency]);
      }
    }
  }
  return frequencies;
})();

function Tuner() {
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState("");
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const animationFrameIdRef = useRef(null);

  useEffect(() => {
    // Setup AudioContext & AnalyserNode
    audioContextRef.current = new (window.AudioContext ||
      window.webkitAudioContext)();

    async function setupAudio() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false,
            sampleRate: 44100,
            channelCount: 1,
            latency: 0,
          },
        });

        const source = audioContextRef.current.createMediaStreamSource(stream);

        analyserRef.current = audioContextRef.current.createAnalyser();
        analyserRef.current.fftSize = 8192;
        analyserRef.current.smoothingTimeConstant = 0.3;

        source.connect(analyserRef.current);

        dataArrayRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);

        detectPitch();
      } catch (err) {
        console.error("Error accessing microphone:", err);
        setStatus("Microphone access denied or unavailable.");
      }
    }

    function findFundamentalFrequency(dataArray, sampleRate, fftSize) {
      const bufferLength = dataArray.length;
      const nyquist = sampleRate / 2;
      const binWidth = nyquist / bufferLength;

      const threshold = Math.max(...dataArray) * 0.1;

      const peaks = [];
      for (let i = 1; i < bufferLength - 1; i++) {
        if (
          dataArray[i] > threshold &&
          dataArray[i] > dataArray[i - 1] &&
          dataArray[i] > dataArray[i + 1]
        ) {
          const frequency = i * binWidth;
          if (frequency >= 60 && frequency <= 1400) {
            peaks.push({ index: i, frequency, amplitude: dataArray[i] });
          }
        }
      }
      if (peaks.length === 0) return null;
      peaks.sort((a, b) => b.amplitude - a.amplitude);
      const strongestPeak = peaks[0];
      for (const peak of peaks) {
        if (peak.frequency < strongestPeak.frequency) {
          const ratio = strongestPeak.frequency / peak.frequency;
          if (Math.abs(ratio - Math.round(ratio)) < 0.05 && ratio >= 1.8) {
            return peak.frequency;
          }
        }
      }
      const lowFreqPeaks = peaks.filter((p) => p.frequency <= 400);
      return lowFreqPeaks.length > 0
        ? lowFreqPeaks[0].frequency
        : strongestPeak.frequency;
    }

    function getNoteFromFrequency(frequency, tolerance = 3) {
      let closestNote = null;
      let smallestDifference = Infinity;

      for (const [noteName, noteFreq] of guitarFrequencies) {
        const difference = Math.abs(noteFreq - frequency);
        if (difference < smallestDifference && difference <= tolerance) {
          smallestDifference = difference;
          closestNote = {
            name: noteName,
            frequency: noteFreq,
            cents: Math.round(1200 * Math.log2(frequency / noteFreq)),
          };
        }
      }
      return closestNote || { name: "Unknown", frequency: 0, cents: 0 };
    }

    let lastDetectionTime = 0;
    const detectionInterval = 100;

    function detectPitch() {
      animationFrameIdRef.current = requestAnimationFrame(detectPitch);
      const now = Date.now();
      if (now - lastDetectionTime < detectionInterval) return;
      lastDetectionTime = now;

      analyserRef.current.getByteFrequencyData(dataArrayRef.current);

      const maxAmplitude = Math.max(...dataArrayRef.current);
      if (maxAmplitude < 30) {
        setStatus("Signal too weak");
        setNote(null);
        return;
      }

      const frequency = findFundamentalFrequency(
        dataArrayRef.current,
        audioContextRef.current.sampleRate,
        analyserRef.current.fftSize
      );

      if (frequency) {
        const noteInfo = getNoteFromFrequency(frequency);
        const centsOff = noteInfo.cents;

        let tuningStatus = "";
        if (Math.abs(centsOff) <= 5) {
          tuningStatus = "✓ In Tune";
        } else if (centsOff > 0) {
          tuningStatus = `↗ ${centsOff} cents sharp`;
        } else {
          tuningStatus = `↙ ${Math.abs(centsOff)} cents flat`;
        }

        setNote({
          frequency: frequency.toFixed(2),
          name: noteInfo.name,
          refFrequency: noteInfo.frequency.toFixed(2),
          cents: centsOff,
          status: tuningStatus,
        });
        setStatus("");
      }
    }

    setupAudio();

    return () => {
      cancelAnimationFrame(animationFrameIdRef.current);
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);
  const width = 300;
  const height = 500
  return (
    <div>
      {/* <h2>Guitar Tuner</h2>
      {note ? (
        <>
          <p>
            Detected Frequency: <strong>{note.frequency} Hz</strong>
          </p>
          <p>
            Closest Note: <strong>{note.name}</strong> (
            {note.refFrequency} Hz)
          </p>
          <p>Tuning: {note.status}</p>
        </>
      ) : (
        <p>{status || "Listening..."}</p>
      )} */}
      <div className="tuner-container">
        
      </div>
      <div className="tuner-controls">

      </div>
      
    </div>
  );
}
export default Tuner;