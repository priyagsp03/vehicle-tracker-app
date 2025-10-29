
const R = 6371

const toRad = value => (value * Math.PI) / 180

// Calculate distance between two coordinates
const getDistance = (lat1, lon1, lat2, lon2) => {
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c 
}

// Calculate speed in km/h using timestamps
export const calculateSpeed = (point1, point2) => {
  if (!point1 || !point2) return 0

  const distance = getDistance(
    point1.latitude,
    point1.longitude,
    point2.latitude,
    point2.longitude,
  )

  const timeDiff =
    (new Date(point2.timestamp) - new Date(point1.timestamp)) / 3600000 // hours

  if (timeDiff === 0) return 0

  return (distance / timeDiff).toFixed(2)
}
