import React from 'react'

const Controls = ({onPlay, onPause, onReset, currentData, speed}) => {
  return (
    <div className="bg-white/85 backdrop-blur-md shadow-xl rounded-2xl p-4 w-72 border border-gray-200 ">
      {/* Buttons */}
      <div className="flex justify-between mb-4" style={{marginTop: '5px'}}>
        <button
          onClick={onPlay}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg mr-3"
          style={{
            borderRadius: '5px',
            backgroundColor: 'gray',
            border: '0px',
            marginRight: '5px',
            width: '100px',
            height: '30px',
          }}
        >
          ▶️ Play
        </button>
        <button
          onClick={onPause}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg"
          style={{
            borderRadius: '5px',
            backgroundColor: 'gray',
            border: '0px',
            marginRight: '5px',
            width: '100px',
            height: '30px',
          }}
        >
          ⏸️ Pause
        </button>
        <button
          onClick={onReset}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg"
          style={{
            borderRadius: '5px',
            backgroundColor: 'gray',
            border: '0px',
            width: '100px',
            height: '30px',
          }}
        >
          🔁 Reset
        </button>
      </div>

      {/* Info */}
      <div
        className="text-center bg-gray"
        style={{
          position: 'absolute',
          top: '50px',
          right: '60px',
          zIndex: 9999,
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '5px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        }}
      >
        <h2 className="text-lg font-bold text-gray-800 mb-2 bg-gray">
          Vehicle Info{' '}
        </h2>
        {currentData ? (
          <>
            <p className="text-sm text-gray-700">
              <strong>Lat:</strong> {currentData.latitude.toFixed(5)}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Lng:</strong> {currentData.longitude.toFixed(5)}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Time:</strong>{' '}
              {new Date(currentData.timestamp).toLocaleTimeString()}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Speed:</strong> {speed} km/h
            </p>
          </>
        ) : (
          <p className="text-gray-500 text-sm">No data</p>
        )}
      </div>
    </div>
  )
}

export default Controls
