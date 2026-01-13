import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  // Format date and time
  const formattedDate = format(currentTime, 'EEEE, MMMM do, yyyy');
  const formattedTime = format(currentTime, 'h:mm:ss a');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dynamic Color Clock</h1>
        <p className="subtitle">A colorful time display widget</p>
      </header>
      
      <main className="clock-container">
        <div className="clock-card">
          <div className="clock-display">
            <div className="time-section">
              <h2 className="time">{formattedTime}</h2>
              <div className="time-label">CURRENT TIME</div>
            </div>
            
            <div className="divider"></div>
            
            <div className="date-section">
              <h3 className="date">{formattedDate}</h3>
              <div className="date-label">TODAY'S DATE</div>
            </div>
          </div>
          
          <div className="clock-footer">
            <div className="timezone">
              Timezone: {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </div>
            <div className="update-info">
              Updates every second
            </div>
          </div>
        </div>
        
        <div className="color-stripes">
          <div className="stripe stripe-1"></div>
          <div className="stripe stripe-2"></div>
          <div className="stripe stripe-3"></div>
          <div className="stripe stripe-4"></div>
          <div className="stripe stripe-5"></div>
        </div>
      </main>
      
      <footer className="app-footer">
        <p>Built with React & date-fns | Dynamic Color Clock Widget</p>
      </footer>
    </div>
  );
}

export default App;