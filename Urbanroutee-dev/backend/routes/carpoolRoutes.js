const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Carpool = require("../models/Carpool");
const fetch = require("node-fetch");

// -------------------------------------------------
// GEOCODING HELPER (OpenStreetMap - Photon)
// -------------------------------------------------
async function geocode(placeName) {
  if (!placeName) return null;

  const MUMBAI_LAT = 19.0760;
  const MUMBAI_LNG = 72.8777;
  const query = placeName.includes(",")
    ? placeName
    : `${placeName}, Mumbai, Maharashtra, India`;

  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
    query
  )}&lat=${MUMBAI_LAT}&lon=${MUMBAI_LNG}&limit=1`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.features || data.features.length === 0) return null;

    const [lng, lat] = data.features[0].geometry.coordinates;
    return { lat, lng };
  } catch (err) {
    console.error("Geocoding Error:", err);
    return null;
  }
}

// -------------------------------------------------
// HELPER: Convert "HH:MM" -> minutes
// -------------------------------------------------
function timeToMinutes(timeStr) {
  try {
    const [h, m] = timeStr.split(":").map(Number);
    return h * 60 + m;
  } catch {
    return 0;
  }
}

// -------------------------------------------------
// HELPER: Haversine Distance (Km)
// -------------------------------------------------
function haversineDistance(lat1, lon1, lat2, lon2) {
  function toRad(x) {
    return (x * Math.PI) / 180;
  }

  const R = 6371; // Earth radius (km)
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// -------------------------------------------------
// CREATE CARPOOL REQUEST (Adds new, doesn't replace)
// -------------------------------------------------
router.post("/request", authMiddleware, async (req, res) => {
  try {
    const { start, end, time } = req.body;
    if (!start || !end || !time)
      return res.status(400).json({ error: "All fields are required" });

    // Geo-locate start + end
    const startCoords = await geocode(start);
    const endCoords = await geocode(end);

    console.log(`✅ Geocoding results: start=${JSON.stringify(startCoords)}, end=${JSON.stringify(endCoords)}`);

    if (!startCoords || !endCoords) {
      return res
        .status(400)
        .json({ error: "Unable to geocode locations" });
    }

    // CREATE NEW REQUEST (not replace)
    const request = await Carpool.create({
      userId: req.user.id,
      name: req.user.name,
      start,
      end,
      time,
      startCoords,
      endCoords,
      status: "pending",
      matchedWith: null,
    });

    console.log("✅ Carpool request created:", request);
    res.json({ message: "Carpool request created successfully!", request });
  } catch (err) {
    console.error("CARPOOL REQUEST ERROR:", err.message);
    res.status(500).json({ error: "Failed to create carpool request" });
  }
});

// -------------------------------------------------
// GET SMART MATCHES
// -------------------------------------------------
router.get("/matches", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get ALL requests by current user
    const myRequests = await Carpool.find({ userId });

    if (!myRequests || myRequests.length === 0) {
      console.log("❌ No requests found for user:", userId);
      return res.json([]);
    }

    // Use the LATEST request
    const myRequest = myRequests[myRequests.length - 1];
    console.log(`✅ Found ${myRequests.length} requests, using latest:`, myRequest);

    if (!myRequest.startCoords || !myRequest.endCoords) {
      console.warn("❌ User's request missing coordinates");
      return res.json([]);
    }

    const myStart = myRequest.startCoords;
    const myEnd = myRequest.endCoords;
    const myTime = timeToMinutes(myRequest.time);

    // Get ALL OTHER users' requests (exclude own userId)
    const others = await Carpool.find({
      userId: { $ne: userId },
    });

    console.log(`✅ Found ${others.length} other requests to match against`);

    const matches = others
      .map((reqDoc) => {
        // SKIP if missing coordinates
        if (
          !reqDoc.startCoords ||
          !reqDoc.endCoords ||
          !reqDoc.startCoords.lat ||
          !reqDoc.startCoords.lng ||
          !reqDoc.endCoords.lat ||
          !reqDoc.endCoords.lng
        ) {
          console.warn(
            `⚠️  Skipping request (missing coords): ${reqDoc._id}`
          );
          return null;
        }

        const theirStart = reqDoc.startCoords;
        const theirEnd = reqDoc.endCoords;
        const theirTime = timeToMinutes(reqDoc.time);

        // Distance calculations
        const startDist = haversineDistance(
          myStart.lat,
          myStart.lng,
          theirStart.lat,
          theirStart.lng
        );
        const endDist = haversineDistance(
          myEnd.lat,
          myEnd.lng,
          theirEnd.lat,
          theirEnd.lng
        );

        // Time difference
        const timeDiff = Math.abs(myTime - theirTime);

        // Combine into score (lower = better)
        const matchScore =
          startDist * 0.5 + endDist * 0.5 + timeDiff * 0.1;

        const match = {
          id: reqDoc._id,
          name: reqDoc.name,
          start: reqDoc.start,
          end: reqDoc.end,
          time: reqDoc.time,
          startDistanceKm: Number(startDist.toFixed(2)),
          endDistanceKm: Number(endDist.toFixed(2)),
          timeDiffMinutes: timeDiff,
          matchScore: Number(matchScore.toFixed(2)),
        };

        console.log(`✅ Valid match found:`, match);
        return match;
      })
      .filter(Boolean)
      .sort((a, b) => a.matchScore - b.matchScore);

    console.log(
      `✅ Final matches count: ${matches.length}`
    );
    res.json(matches);
  } catch (err) {
    console.error("MATCH ERROR:", err);
    res.status(500).json({ error: "Failed to load matches" });
  }
});

module.exports = router;
