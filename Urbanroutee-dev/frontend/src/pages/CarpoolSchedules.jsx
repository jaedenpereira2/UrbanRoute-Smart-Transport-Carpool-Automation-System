import { useState, useEffect } from "react";
import axios from "axios";

export default function CarpoolSchedules() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/carpool/matches",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMatches(response.data);
      setError("");
    } catch (err) {
      console.error("Error fetching matches:", err);
      setError("Failed to load carpool matches");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-accent mb-8">
          Carpool Matches
        </h1>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Finding matches...</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">
              No matching carpool requests yet. Create a request first!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => (
              <div
                key={match.id}
                className="bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-primary/30 hover:border-primary/60 transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* User Info */}
                  <div>
                    <p className="text-sm text-gray-400">Passenger</p>
                    <p className="text-xl font-semibold text-accent">
                      {match.name}
                    </p>
                  </div>

                  {/* Route */}
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Route</p>
                    <p className="text-sm text-white">
                      <strong>{match.start}</strong> → <strong>{match.end}</strong>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {match.startDistanceKm} km • {match.endDistanceKm} km
                    </p>
                  </div>

                  {/* Time & Match Score */}
                  <div>
                    <p className="text-sm text-gray-400">Time & Match Score</p>
                    <p className="text-sm text-white">
                      Depart: <strong>{match.time}</strong>
                    </p>
                    <div className="mt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-semibold">
                          Score: {match.matchScore}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Time diff: {match.timeDiffMinutes} min
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-3">
                  <button className="flex-1 bg-gradient-to-r from-primary to-accent text-white font-semibold py-2 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition">
                    Connect
                  </button>
                  <button className="flex-1 bg-gray-700/40 text-gray-300 font-semibold py-2 rounded-lg hover:bg-gray-700/60 transition">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
