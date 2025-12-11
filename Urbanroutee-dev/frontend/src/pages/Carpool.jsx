import { useState } from "react";
import axios from "axios";
import Map from "../components/Map";
import { geocode } from "../utils/geocode";

export default function Carpool() {
  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");
  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const previewRoute = async () => {
    const start = await geocode(startInput);
    const end = await geocode(endInput);

    if (!start || !end) {
      setMessage("Could not find locations. Try another name.");
      return;
    }

    setStartCoords(start);
    setEndCoords(end);
  };

  const submitRequest = async (e) => {
    e.preventDefault();

    if (!startInput || !endInput || !time) {
      setMessage("❌ Please fill all fields!");
      return;
    }

    setLoading(true);
    setMessage("⏳ Submitting...");

    try {
      const token = localStorage.getItem("token");
      console.log("🔐 TOKEN CHECK:", token ? "✅ Token exists" : "❌ NO TOKEN!");

      if (!token) {
        throw new Error("No authentication token. Please login again.");
      }

      const requestBody = {
        start: startInput,
        end: endInput,
        time,
      };

      console.log("📤 FULL REQUEST BODY:", requestBody);
      console.log("🔑 AUTH HEADER:", `Bearer ${token.substring(0, 20)}...`);

      const response = await axios.post(
        "http://localhost:5000/api/carpool/request",
        requestBody,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 10000, // 10 second timeout
        }
      );

      console.log("✅ SUCCESS! Backend Response:", response.data);
      setMessage("✅ Carpool request created! Redirecting in 2 seconds...");

      // Clear form
      setStartInput("");
      setEndInput("");
      setTime("");
      setStartCoords(null);
      setEndCoords(null);

      setTimeout(() => {
        window.location.href = "/matches";
      }, 2000);
    } catch (error) {
      console.error("❌❌❌ FULL ERROR OBJECT:", error);
      console.error("Response status:", error.response?.status);
      console.error("Response data:", error.response?.data);
      console.error("Error message:", error.message);
      console.error("Error code:", error.code);

      let errorMsg = "❌ Failed to create request!";

      if (error.response?.data?.error) {
        errorMsg = `❌ Server error: ${error.response.data.error}`;
      } else if (error.code === "ECONNABORTED") {
        errorMsg = "❌ Request timeout - server may be down";
      } else if (error.message === "Network Error") {
        errorMsg = "❌ Network error - check if backend is running on port 5000";
      } else if (error.message.includes("No authentication token")) {
        errorMsg = error.message;
      } else {
        errorMsg = `❌ Error: ${error.message}`;
      }

      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-secondary text-white py-20">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8 text-primary">
          Request a Carpool
        </h1>

        <form onSubmit={submitRequest} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              Pickup Location
            </label>
            <input
              type="text"
              value={startInput}
              onChange={(e) => setStartInput(e.target.value)}
              placeholder="e.g., Vakola, Malad West"
              className="w-full px-4 py-3 bg-gray-800 border border-primary/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Drop Location
            </label>
            <input
              type="text"
              value={endInput}
              onChange={(e) => setEndInput(e.target.value)}
              placeholder="e.g., Malad, Andheri"
              className="w-full px-4 py-3 bg-gray-800 border border-primary/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Preferred Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-primary/30 rounded-lg text-white focus:outline-none focus:border-primary"
            />
          </div>

          <button
            type="button"
            onClick={previewRoute}
            className="w-full px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition"
          >
            📍 Preview Route
          </button>

          {startCoords && endCoords && (
            <div className="border border-primary/30 rounded-lg overflow-hidden h-96">
              <Map start={startCoords} end={endCoords} />
            </div>
          )}

          {message && (
            <div className="p-4 bg-gray-800 border border-primary/30 rounded-lg text-sm font-medium">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-primary hover:bg-primary/80 text-white font-semibold rounded-lg transition disabled:opacity-50"
          >
            {loading ? "⏳ Creating..." : "✅ Create Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
