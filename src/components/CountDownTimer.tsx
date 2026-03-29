import { useState, useEffect } from "react";

export interface CountdownProps {
  initialSeconds: number;
  amount: number;
  fromCurrency: string;
  convertedAmount: string;
  toCurrency: string;
  setConverted: (a: boolean) => void;
}

const CountdownTimer = ({
  initialSeconds,
  amount,
  fromCurrency,
  convertedAmount,
  toCurrency,
  setConverted,
}: CountdownProps) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      setConverted(false);
      if (interval) clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds]);

  // Format time as MM:SS
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div
      data-testid="countdowntimer"
      style={{
        textAlign: "center",
        padding: "20px",
        fontFamily: "monospace",
        marginTop: '20px'
      }}
    >
      <span
        style={{
          fontSize: "2rem",
          backgroundColor: "blueviolet",
          borderRadius: "5px",
          padding: "10px",
        }}
      >{`${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`}</span>
      <h2
        style={{ fontSize: "2rem", marginTop: "15px" }}
      >{`Expires In: ${formatTime(seconds)}`}</h2>
    </div>
  );
};

export default CountdownTimer;
