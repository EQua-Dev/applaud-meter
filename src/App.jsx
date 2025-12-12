/**App.jsx */
import React, { useState, useRef, useEffect } from "react";
import { Trophy, Plus, Trash2, Mic, Users, Award, MicOff } from "lucide-react";

export default function ApplaudMeter() {
  const [competitions, setCompetitions] = useState([]);
  const [activeCompId, setActiveCompId] = useState(null);
  const [newCompName, setNewCompName] = useState("");
  const [newContestant, setNewContestant] = useState("");
  const [view, setView] = useState("list");
  const [judging, setJudging] = useState(null);
  const [clap1, setClap1] = useState(null);
  const [clap2, setClap2] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [currentClap, setCurrentClap] = useState(1);
  const [currentDb, setCurrentDb] = useState(0);
  const [peakDb, setPeakDb] = useState(0);

  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const micStreamRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      audioContextRef.current = new (window.AudioContext ||
        window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const microphone =
        audioContextRef.current.createMediaStreamSource(stream);

      analyserRef.current.fftSize = 512;
      analyserRef.current.smoothingTimeConstant = 0.3;
      microphone.connect(analyserRef.current);

      setIsListening(true);
      setPeakDb(0);
      measureVolume();
    } catch (err) {
      alert("Could not access microphone. Please allow microphone access.");
      console.error(err);
    }
  };

  const measureVolume = () => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    let sum = 0;
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i];
    }
    const average = sum / dataArray.length;

    // Convert to a decibel-like scale (0-120)
    const db = Math.min(120, (average / 255) * 120);
    setCurrentDb(db);

    setPeakDb((prev) => Math.max(prev, db));

    animationRef.current = requestAnimationFrame(measureVolume);
  };

  const stopListening = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setIsListening(false);
  };

  const captureClap = () => {
    const capturedDb = peakDb;

    if (currentClap === 1) {
      setClap1(capturedDb);
      setCurrentClap(2);
      setPeakDb(0);
    } else {
      setClap2(capturedDb);
      stopListening();
    }
  };

  const saveClaps = () => {
    if (clap1 === null || clap2 === null) return;

    const avg = (clap1 + clap2) / 2;
    setCompetitions(
      competitions.map((comp) => {
        if (comp.id === activeCompId) {
          return {
            ...comp,
            contestants: comp.contestants.map((cont) => {
              if (cont.id === judging.id) {
                return { ...cont, claps: avg };
              }
              return cont;
            }),
          };
        }
        return comp;
      })
    );

    resetJudging();
  };

  const resetJudging = () => {
    stopListening();
    setJudging(null);
    setClap1(null);
    setClap2(null);
    setCurrentClap(1);
    setCurrentDb(0);
    setPeakDb(0);
    setView("list");
  };

  const addCompetition = () => {
    if (!newCompName.trim()) return;
    const comp = {
      id: Date.now(),
      name: newCompName,
      contestants: [],
    };
    setCompetitions([...competitions, comp]);
    setNewCompName("");
  };

  const deleteCompetition = (id) => {
    setCompetitions(competitions.filter((c) => c.id !== id));
    if (activeCompId === id) setActiveCompId(null);
  };

  const addContestant = () => {
    if (!newContestant.trim() || !activeCompId) return;
    setCompetitions(
      competitions.map((c) => {
        if (c.id === activeCompId) {
          return {
            ...c,
            contestants: [
              ...c.contestants,
              {
                id: Date.now(),
                name: newContestant,
                claps: null,
              },
            ],
          };
        }
        return c;
      })
    );
    setNewContestant("");
  };

  const deleteContestant = (contestantId) => {
    setCompetitions(
      competitions.map((c) => {
        if (c.id === activeCompId) {
          return {
            ...c,
            contestants: c.contestants.filter(
              (cont) => cont.id !== contestantId
            ),
          };
        }
        return c;
      })
    );
  };

  const startJudging = (contestant) => {
    setJudging(contestant);
    setClap1(null);
    setClap2(null);
    setCurrentClap(1);
    setView("judge");
  };

  const activeComp = competitions.find((c) => c.id === activeCompId);
  const sortedContestants = activeComp
    ? [...activeComp.contestants].sort(
        (a, b) => (b.claps || 0) - (a.claps || 0)
      )
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-700 to-pink-600 p-6 text-white">
            <div className="flex items-center gap-3 pb-4">
              <Trophy size={40} />
              <h1 className="text-4xl font-bold">
                FleekQy Party Applaud Meter
              </h1>
            </div>

            <p className="text-md">Made in EQua Studios with ❤️</p>
          </div>

          <div className="p-6">
            {!activeCompId ? (
              <div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">
                  Competitions
                </h2>

                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    value={newCompName}
                    onChange={(e) => setNewCompName(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addCompetition()}
                    placeholder="New competition name..."
                    className="flex-1 px-4 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={addCompetition}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2"
                  >
                    <Plus size={20} /> Add
                  </button>
                </div>

                <div className="space-y-3">
                  {competitions.map((comp) => (
                    <div
                      key={comp.id}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg"
                    >
                      <div>
                        <h3 className="font-bold text-lg text-gray-800">
                          {comp.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {comp.contestants.length} contestants
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveCompId(comp.id)}
                          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                        >
                          Open
                        </button>
                        <button
                          onClick={() => deleteCompetition(comp.id)}
                          className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : view === "list" ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {activeComp.name}
                  </h2>
                  <button
                    onClick={() => setActiveCompId(null)}
                    className="text-purple-600 hover:text-purple-800 font-semibold"
                  >
                    ← Back to Competitions
                  </button>
                </div>

                <div className="flex gap-2 mb-6">
                  <input
                    type="text"
                    value={newContestant}
                    onChange={(e) => setNewContestant(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addContestant()}
                    placeholder="Contestant name..."
                    className="flex-1 px-4 py-2 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500"
                  />
                  <button
                    onClick={addContestant}
                    className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 flex items-center gap-2"
                  >
                    <Plus size={20} /> Add
                  </button>
                </div>

                <div className="space-y-3">
                  {sortedContestants.map((contestant, idx) => (
                    <div
                      key={contestant.id}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border-2 border-pink-200"
                    >
                      <div className="flex items-center gap-4">
                        {contestant.claps !== null && (
                          <div className="text-3xl font-bold text-purple-600">
                            #{idx + 1}
                          </div>
                        )}
                        <div>
                          <h3 className="font-bold text-lg text-gray-800">
                            {contestant.name}
                          </h3>
                          {contestant.claps !== null ? (
                            <p className="text-2xl font-bold text-pink-600">
                              {contestant.claps.toFixed(1)} dB
                            </p>
                          ) : (
                            <p className="text-gray-500">Not judged yet</p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startJudging(contestant)}
                          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2"
                        >
                          <Mic size={20} /> Judge
                        </button>
                        <button
                          onClick={() => deleteContestant(contestant.id)}
                          className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {sortedContestants.length > 0 &&
                  sortedContestants.every((c) => c.claps !== null) && (
                    <div className="mt-8 p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl border-4 border-yellow-400">
                      <div className="flex items-center gap-3 mb-4">
                        <Award size={40} className="text-yellow-600" />
                        <h3 className="text-2xl font-bold text-gray-800">
                          Winner!
                        </h3>
                      </div>
                      <p className="text-3xl font-bold text-yellow-600">
                        {sortedContestants[0].name}
                      </p>
                      <p className="text-xl text-gray-700">
                        Score: {sortedContestants[0].claps.toFixed(1)} dB
                      </p>
                    </div>
                  )}
              </div>
            ) : (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Judging
                  </h2>
                  <p className="text-2xl text-purple-600 font-semibold">
                    {judging.name}
                  </p>
                </div>

                {!isListening && clap1 === null && (
                  <div className="text-center mb-8">
                    <p className="text-lg text-gray-700 mb-4">
                      Ready to measure the first clap?
                    </p>
                    <button
                      onClick={startListening}
                      className="bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700 flex items-center gap-3 mx-auto text-xl font-bold"
                    >
                      <Mic size={32} /> Start Listening
                    </button>
                  </div>
                )}

                {isListening && (
                  <div className="mb-8">
                    <div className="text-center mb-4">
                      <p className="text-2xl font-bold text-purple-600 mb-2">
                        Clap {currentClap} of 2
                      </p>
                      <p className="text-gray-600">Listening for applause...</p>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-sm font-semibold text-gray-600">
                          Current:
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-green-400 to-blue-500 h-full transition-all duration-100"
                            style={{ width: `${(currentDb / 120) * 100}%` }}
                          />
                        </div>
                        <span className="text-lg font-bold text-blue-600 w-16">
                          {currentDb.toFixed(0)}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-gray-600">
                          Peak:
                        </span>
                        <div className="flex-1 bg-gray-200 rounded-full h-8 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-orange-400 to-red-500 h-full transition-all duration-300"
                            style={{ width: `${(peakDb / 120) * 100}%` }}
                          />
                        </div>
                        <span className="text-lg font-bold text-red-600 w-16">
                          {peakDb.toFixed(0)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={captureClap}
                        className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-lg font-semibold"
                      >
                        Capture Clap {currentClap}
                      </button>
                      <button
                        onClick={resetJudging}
                        className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
                      >
                        <MicOff size={20} /> Cancel
                      </button>
                    </div>
                  </div>
                )}

                {clap1 !== null && clap2 === null && !isListening && (
                  <div className="mb-8">
                    <div className="p-4 bg-green-100 rounded-lg mb-4">
                      <p className="text-lg text-gray-700">
                        First clap captured:
                      </p>
                      <p className="text-3xl font-bold text-green-600">
                        {clap1.toFixed(1)} dB
                      </p>
                    </div>
                    <button
                      onClick={startListening}
                      className="w-full bg-green-600 text-white px-8 py-4 rounded-xl hover:bg-green-700 flex items-center justify-center gap-3 text-xl font-bold"
                    >
                      <Mic size={32} /> Measure Second Clap
                    </button>
                  </div>
                )}

                {clap1 !== null && clap2 !== null && (
                  <div>
                    <div className="space-y-4 mb-6">
                      <div className="p-4 bg-blue-100 rounded-lg">
                        <p className="text-lg text-gray-700">First clap:</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {clap1.toFixed(1)} dB
                        </p>
                      </div>
                      <div className="p-4 bg-blue-100 rounded-lg">
                        <p className="text-lg text-gray-700">Second clap:</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {clap2.toFixed(1)} dB
                        </p>
                      </div>
                      <div className="p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg border-4 border-green-400">
                        <p className="text-lg text-gray-700">Average Score:</p>
                        <p className="text-4xl font-bold text-green-600">
                          {((clap1 + clap2) / 2).toFixed(1)} dB
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={saveClaps}
                        className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 text-lg font-semibold"
                      >
                        Save Score
                      </button>
                      <button
                        onClick={resetJudging}
                        className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-100 text-lg font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
