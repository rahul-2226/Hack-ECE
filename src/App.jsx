import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { EventDataProvider } from './context';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter>
      <EventDataProvider>
        <AppRoutes />
      </EventDataProvider>
    </BrowserRouter>
  );
}

export default App;
