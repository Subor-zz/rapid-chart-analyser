# Rapid Chart Analyser

Self-healing crypto signal analyzer that tracks its own predictions, evaluates accuracy, and proposes tuning — with a user review gate so nothing changes without your approval.

## Features

- **Live Analysis**: Pull real-time data from Binance public API for any trading pair
- **9 Technical Indicators**: RSI, MACD, EMA crossovers, Bollinger Bands, Stochastic, Volume, Candle patterns, ATR, Rate of Change
- **Weighted Probability Scoring**: Directional probability (bullish/bearish/neutral)
- **Prediction Logging**: Every analysis is logged with entry price and outcome window
- **Self-Evaluation**: Scores each indicator's accuracy against actual outcomes
- **Proposed Tuning**: Suggests weight & threshold adjustments based on performance
- **User Review Gate**: Accept/reject each proposed change individually
- **Persistent Storage**: Config, predictions, and tuning history persist via localStorage

## Self-Healing Loop

```
Analyze → Log prediction → Wait for outcome window →
Check actual price → Run evaluation → Score indicators →
Propose config changes → User review → Apply/reject →
Next analysis uses improved parameters
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and hit ANALYZE.

## Tech Stack

- React 18 + Vite
- Binance Public REST API + WebSocket
- localStorage for persistence (polyfilled from Claude artifact storage)

## Built by

Borus / Digitech Solutions
