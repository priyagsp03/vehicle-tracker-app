import React, {useEffect, useState, useRef} from 'react'
import {MapContainer, TileLayer, Polyline, Marker} from 'react-leaflet'
import L from 'leaflet'
import Controls from './components/Controls'
import {calculateSpeed} from './utils/calculateSpeed'
import 'leaflet/dist/leaflet.css'

const VehicleMap = () => {
  const [routeData, setRouteData] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const intervalRef = useRef(null)

  // Fetch dummy route data
  useEffect(() => {
    fetch('/dummy-route.json')
      .then(res => res.json())
      .then(data => setRouteData(data))
      .catch(err => console.error('Error loading data:', err))
  }, [])

  // Auto-play simulation
  useEffect(() => {
    if (isPlaying && routeData.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev < routeData.length - 1 ? prev + 1 : prev))
      }, 2000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, routeData])

  const handlePlay = () => setIsPlaying(true)
  const handlePause = () => setIsPlaying(false)
  const handleReset = () => {
    setIsPlaying(false)
    setCurrentIndex(0)
  }

  const currentData = routeData[currentIndex]
  const traveledRoute = routeData
    .slice(0, currentIndex + 1)
    .map(p => [p.latitude, p.longitude])

  const vehicleIcon = L.divIcon({
    className: 'text-2xl',
    html: '🚗',
    iconSize: [32, 32],
  })

  const speed = calculateSpeed(currentIndex, routeData)

  return (
    <div className="relative w-screen h-screen">
     
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        scrollWheelZoom={true}
        style={{
          height: '100vh',
          width: '100vw',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        <Polyline
          pathOptions={{color: 'gray', weight: 3, opacity: 0.5}}
          positions={routeData.map(p => [p.latitude, p.longitude])}
        />
        <Polyline
          pathOptions={{color: 'red', weight: 5, opacity: 0.9}}
          positions={traveledRoute}
        />
        {currentData && (
          <Marker
            position={[currentData.latitude, currentData.longitude]}
            icon={vehicleIcon}
          />
        )}
      </MapContainer>

      
      <div
        style={{position: 'absolute', zIndex: 9999, top: '16px', right: '16px'}}
      >
        <Controls
          isPlaying={isPlaying}
          onPlay={handlePlay}
          onPause={handlePause}
          onReset={handleReset}
          currentData={currentData}
          speed={speed}
        />
      </div>
    </div>
  )
}

export default VehicleMap
