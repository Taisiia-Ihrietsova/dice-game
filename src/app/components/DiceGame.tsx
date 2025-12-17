"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Slider,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Button,
  Alert,
  AlertTitle,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Card,
  Tooltip,
  TooltipProps,
  tooltipClasses,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

interface GameResult {
  time: string;
  guess: string;
  result: number;
  won: boolean;
}


export default function DiceGame() {
  const [threshold, setThreshold] = useState<number>(20);
  const [prediction, setPrediction] = useState<"under" | "over">("under");
  const [currentRoll, setCurrentRoll] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<{
    won: boolean;
    message: string;
  } | null>(null);
  const [gameHistory, setGameHistory] = useState<GameResult[]>([]);

  const handlePlay = () => {
    const roll = Math.floor(Math.random() * 100) + 1;
    setCurrentRoll(roll);

    let won = false;
    if (prediction === "under") {
      won = roll < threshold;
    } else {
      won = roll > threshold;
    }

    const result: GameResult = {
      time: new Date().toLocaleTimeString("uk-UA", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      guess: `${prediction === "under" ? "Under" : "Over"} ${threshold}`,
      result: roll,
      won,
    };

    setLastResult({
      won,
      message: won ? "You won" : `You lost - Number was ${roll < threshold ? "lower" : "higher"}`,
    });

    setGameHistory((prev) => {
      const newHistory = [result, ...prev];
      return newHistory.slice(0, 10);
    });
  };
  const marks = Array.from({ length: 11 }, (_, i) => {
    const value = i * 20;
    return {
      value,
    };
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#424242",
        padding: 3,
      }}
    >
      <Container maxWidth="lg">
        <Card
          sx={{
            backgroundColor: "#ffffff",
            borderRadius: 2,
            padding: 3,
          }}
        >

          {lastResult && (
            <Alert
              severity={lastResult.won ? "success" : "error"}
              icon={
                lastResult.won ? <CheckCircleIcon /> : <ErrorIcon />
              }
              sx={{
                mb: 3,
                backgroundColor: lastResult.won ? "#2E7D32" : "#D32F2F",
                color: "white",
                "& .MuiAlert-icon": {
                  color: "white",
                },
              }}
            >
              <AlertTitle sx={{ color: "white", fontWeight: "bold" }}>
                {lastResult.won ? "You won" : "You lost"}
              </AlertTitle>
              {!lastResult.won && (
                <Typography sx={{ color: "white" }}>
                  Number was {currentRoll && currentRoll < threshold ? "lower" : "higher"}
                </Typography>
              )}
            </Alert>
          )}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",

            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: "96px",
                fontWeight: "300",
                color: "rgba(0, 0, 0, 0.87)",
                px: 13.5,
                py: 5.5,
                mb: 4,
                backgroundColor: "rgba(0, 0, 0, 0.04)",
                borderRadius: 1,
              }}
            >
              {currentRoll !== null ? currentRoll : "?"}
            </Typography>
          </Box>

          <Box sx={{ mb: 4, }}>
            <FormControl component="fieldset" sx={{
              mb: 3, display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}>
              <RadioGroup
                row
                value={prediction}
                onChange={(e) =>
                  setPrediction(e.target.value as "under" | "over")
                }
                sx={{
                  justifyContent: "center",
                  "&.Mui-checked": {
                    color: "#9c27b0",
                    "& .MuiRadio-root": {
                      color: "#9c27b0",
                    },
                  },
                }}
              >
                <FormControlLabel
                  value="under"
                  control={<Radio />}
                  label="Under"
                  labelPlacement="start"
                />
                <FormControlLabel
                  value="over"
                  control={<Radio />}
                  label="Over"
                  labelPlacement="start"
                />
              </RadioGroup>
            </FormControl>

            <Box sx={{ px: 2, pt: 2, position: "relative", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
              <Slider
                value={threshold}
                onChange={(_, value) => setThreshold(value as number)}
                min={0}
                max={100}
                step={1}
                marks={marks} 
                valueLabelDisplay="auto"
                
                sx={{
                  width: "320px",
                  color: "#9c27b0",
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "320px",
                  mt: 2,
                }}
              >
                <Typography variant="caption" sx={{ color: "rgba(0, 0, 0, 0.6)" }}>
                  0
                </Typography>
                <Typography variant="caption" sx={{ color: "rgba(0, 0, 0, 0.6)" }}>
                  100
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
            <Button
              variant="contained"
              onClick={handlePlay}
              sx={{
                width: "320px",
                backgroundColor: "#9c27b0",
                color: "white",
                padding: "12px 48px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#7b1fa2",
                },
              }}
            >
              PLAY
            </Button>
          </Box>

          <TableContainer component={Paper} sx={{ boxShadow: "none" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold", color: "rgba(0, 0, 0, 0.87)" }}>
                    Time
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "rgba(0, 0, 0, 0.87)" }}>
                    Guess
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "rgba(0, 0, 0, 0.87)" }}>
                    Result
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {gameHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} sx={{ textAlign: "center", color: "#9e9e9e" }}>
                      No game history yet
                    </TableCell>
                  </TableRow>
                ) : (
                  gameHistory.map((game, index) => (
                    <TableRow key={index}>
                      <TableCell sx={{ color: "rgba(0, 0, 0, 0.87)" }}>{game.time}</TableCell>
                      <TableCell sx={{ color: "rgba(0, 0, 0, 0.87)" }}>{game.guess}</TableCell>
                      <TableCell
                        sx={{
                          color: game.won ? "#4caf50" : "#f44336",
                          fontWeight: "bold",
                        }}
                      >
                        {game.result}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Container>
    </Box>
  );
}

