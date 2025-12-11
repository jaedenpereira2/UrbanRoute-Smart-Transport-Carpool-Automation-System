export async function geocode(placeName) {
  if (!placeName) return null;

  // Bias to Mumbai, Maharashtra coordinates
  const MUMBAI_LAT = 19.0760;
  const MUMBAI_LNG = 72.8777;
  
  // Format the place name with Mumbai context to get better results
  const query = placeName.includes(",") ? placeName : `${placeName}, Mumbai, Maharashtra, India`;

  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
    query
  )}&lat=${MUMBAI_LAT}&lon=${MUMBAI_LNG}&limit=1`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log(`✅ Geocoding "${placeName}"`, {
      query,
      features: data.features?.length,
      result: data.features?.[0]?.properties?.name,
    });

    if (!data.features || data.features.length === 0) {
      console.warn(`❌ No location found for: ${placeName}`);
      return null;
    }

    const [lng, lat] = data.features[0].geometry.coordinates;
    console.log(`📍 Got coordinates:`, { place: placeName, lat, lng });
    return { lat, lng };
  } catch (err) {
    console.error("Geocoding error:", err);
    return null;
  }
}
