import { useState } from 'react';

function App() {
  const locations = [
    'Canteen', 'Library', 'Admin Block', 'Hostel', 
    'Auditorium', 'lab', 'Main Gate', 'Parking Lot', 
    'Sports Complex', 'Garden'
  ];

  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [route, setRoute] = useState([]);
  const [error, setError] = useState('');

  const findRoute = async () => {
    if (!source || !destination) {
      setError('Please select both source and destination');
      return;
    }

    if (source === destination) {
      setError('Source and destination cannot be the same');
      return;
    }

    setError('');

    try {
      const response = await fetch('http://localhost:5000/find-route', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ source, destination }),
      });

      const data = await response.json();

      if (data.nodes && data.nodes.length > 0) {
        setRoute(data.nodes);
      } else {
        setError('No route found between these locations');
        setRoute([]);
      }
    } catch (err) {
      setError('Failed to connect to server. Make sure backend is running.');
      setRoute([]);
    }
  };

  return (
    <div className="container">
      <h1>🗺️ Campus Navigation System</h1>

      <div className="form-group">
        <label>Source Location:</label>
        <select 
          className="form-select" 
          value={source} 
          onChange={(e) => setSource(e.target.value)}
        >
          <option value="">Select Source</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Destination Location:</label>
        <select 
          className="form-select" 
          value={destination} 
          onChange={(e) => setDestination(e.target.value)}
        >
          <option value="">Select Destination</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <button className="btn btn-primary" onClick={findRoute}>
        Find Route 🚀
      </button>

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          {error}
        </div>
      )}

      {route.length > 0 && (
        <div className="route-display fade-in">
          <h5>📍 Your Route:</h5>
          <div>
            {route.map((location, index) => (
              <span key={index}>
                <span className="route-step">
                  <span className="icon">📌</span>
                  {location}
                </span>
                {index < route.length - 1 && <span className="arrow">→</span>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;