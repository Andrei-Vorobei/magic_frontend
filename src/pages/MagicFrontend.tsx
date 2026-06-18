import { useState } from "react";
import { Box, type CSSProperties, Paper } from "@mui/material";
import { Increment } from '../components/Increment/Increment';
import { Palindrome } from "../components/Palindrome/Palindrome";
import { Timer } from "../components/Timer/Timer";
import { StringReverse } from "../components/StringReverse/StringRevers";
import { Anagram } from "../components/Anagrom/Anagram";

export const MagicFrontend: React.FC = () => {
  const [apps, setApps] = useState([Timer, Increment, Palindrome, StringReverse, Anagram]);
  const home: CSSProperties = {
    height: '100%',
    padding: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  };

  const paper: CSSProperties = {
    padding: 2,
  }

  

  return (
    <Box sx={ home }>
      {apps.map((App, index) => (
        <Paper key={index} elevation={5} sx={ paper }>
          <App />
        </Paper>
      ))}
    </Box>
  )
};

export default MagicFrontend;