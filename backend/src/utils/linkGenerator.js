module.exports = function generateLinks(activityTitle, cityName) {
  const query = encodeURIComponent(`${activityTitle} ${cityName}`);

  return {
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    tripAdvisorUrl: `https://www.tripadvisor.com/Search?q=${query}`,
    bookingUrl: `https://www.viator.com/searchResults/all?text=${query}`,
  };
};
