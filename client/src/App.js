import './App.css';

import React from 'react';
import {ThemeProvider} from './providers';
import MainPage from '@components/MainPage';

const App = () => (
  <ThemeProvider>
    <MainPage/>
  </ThemeProvider>
);

export default App;
