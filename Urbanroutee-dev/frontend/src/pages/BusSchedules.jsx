import { useState, useEffect } from "react";
import axios from "axios";

export default function BusSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const response = await axios.get("http://localhost:5000/api/bus/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setSchedules(response.data);
      setError("");
    } catch (err) {
      console.error("Error fetching schedules:", err);
      setError("Failed to load bus schedules");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-accent mb-8">
          Available Bus Schedules
        </h1>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Loading schedules...</p>
          </div>
        ) : schedules.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No bus schedules available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schedules.map((schedule) => (
              <div
                key={schedule._id}
                className="bg-black/40 backdrop-blur-xl p-6 rounded-2xl border border-primary/30 hover:border-primary/60 transition"
              >
                {/* Driver Info */}
                <div className="mb-4 pb-4 border-b border-primary/20">
                  <p className="text-sm text-gray-400">Driver</p>
                  <p className="text-lg font-semibold text-accent">
                    {schedule.driver?.name || "Unknown Driver"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {schedule.driver?.email}
                  </p>
                </div>

                {/* Route Info */}
                <div className="mb-4 pb-4 border-b border-primary/20">
                  <p className="text-sm text-gray-400 mb-2">Route</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">📍 From</p>
                      <p className="text-sm text-gray-300">{schedule.start}</p>
                    </div>
                    <div className="text-2xl text-primary">→</div>
                    <div>
                      <p className="text-white font-medium">📍 To</p>
                      <p className="text-sm text-gray-300">{schedule.end}</p>
                    </div>
                  </div>
                </div>

                {/* Time & Capacity */}
                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-primary/20">
                  <div>
                    <p className="text-sm text-gray-400">Departure</p>
                    <p className="text-lg font-semibold text-accent">
                      {schedule.time}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Capacity</p>
                    <p className="text-lg font-semibold text-accent">
                      {schedule.capacity} seats
                    </p>
                  </div>
                </div>

                {/* Status */}
                <div className="mb-4">
                  <p className="text-sm text-gray-400">Status</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-green-400">Available</span>
                  </div>
                </div>

                {/* Book Button */}
                <button className="w-full bg-gradient-to-r from-primary to-accent text-white font-semibold py-2 rounded-lg hover:shadow-lg hover:shadow-primary/50 transition">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
