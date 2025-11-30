import React from 'react';

export default function StatusIndicator({ status }) {
   const statusConfig = {
      operational: { color: 'green', text: 'Operational' },
      degraded: { color: 'yellow', text: 'Degraded' },
      outage: { color: 'red', text: 'Outage' },
      maintenance: { color: 'blue', text: 'Maintenance' },
   };

   const config = statusConfig[status] || statusConfig.operational;

   return (
      <div className="status-indicator">
         <span className={`status-dot ${config.color}`}></span>
         <span className="status-text">{config.text}</span>
      </div>
   );
}