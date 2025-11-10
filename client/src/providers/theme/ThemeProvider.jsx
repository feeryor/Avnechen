import React from 'react';
import {ThemeProvider as MaterialThemeProvider, createMuiTheme} from '@material-ui/core';
import overrides from './overrides';

const theme = createMuiTheme({
  direction: 'rtl',
  overrides
});

export const ThemeProvider = ({children}) => (
  <MaterialThemeProvider theme={theme}>
    {children}
  </MaterialThemeProvider>
);