module.exports = function calculateCost(itinerary, preferences = {}) {
  let totalTransport = 0;
  let totalFood = 0;
  let totalHotel = 0;
  let totalActivities = 0;

  const avgFoodCost = preferences.foodCost || 300;
  const avgHotelCost = preferences.hotelCost || 1500;
  const transportRate = preferences.transportRate || 8;
  const activityFee = preferences.activityFee || 200;

  itinerary.days.forEach((day) => {
    totalFood += avgFoodCost * 2;
    totalHotel += avgHotelCost;
    totalActivities += day.activities.length * activityFee;
  });

  const cities = itinerary.cities || [];
  for (let i = 1; i < cities.length; i++) {
    const from = cities[i - 1];
    const to = cities[i];

    if (from.lat && from.lon && to.lat && to.lon) {
      const dist = getDistance(from.lat, from.lon, to.lat, to.lon);
      totalTransport += dist * transportRate;
    }
  }

  return {
    transport: Math.round(totalTransport),
    food: Math.round(totalFood),
    hotel: Math.round(totalHotel),
    activities: Math.round(totalActivities),
    total: Math.round(
      totalTransport + totalFood + totalHotel + totalActivities
    ),
  };
};

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    0.5 -
    Math.cos(dLat) / 2 +
    (Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      (1 - Math.cos(dLon))) /
      2;

  return R * 2 * Math.asin(Math.sqrt(a));
}
