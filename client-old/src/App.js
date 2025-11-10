import './App.css';
import MainPage from "./Components/MainPage";
import React from "react";
import {createMuiTheme, ThemeProvider} from "@material-ui/core/styles";

function App() {
    const theme = createMuiTheme({
        direction: "rtl",
        overrides: {
            // Style sheet name
            MuiFormLabel: {
                // Name of the rule
                "root": {
                    "right": 30,
                    "left": "unset",
                    "&$focused": {
                        "right": 20,
                        "left": "unset",
                    },
                    "&$filled": {
                        "right": 20,
                        "left": "unset",
                    },
                }
            },
            MuiSelect: {
                'iconOutlined': {
                    "right": 'unset',
                    "left": 10
                }
            }
        },
    });
    return (
        <ThemeProvider theme={theme}>
            <MainPage/>
        </ThemeProvider>
    );
}

export default App;
