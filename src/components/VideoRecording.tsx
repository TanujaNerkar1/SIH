import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { Circle, Square, RotateCcw } from "lucide-react";

interface VideoRecordingProps {
  testType: string;
  onComplete: () => void;
  onCancel: () => void;
}

export function VideoRecording({ testType, onComplete, onCancel }: VideoRecordingProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [currentPhase, setCurrentPhase] = useState("ready"); // ready, countdown, recording, complete

  const testDurations = {
    "vertical-jump": 30,
    "shuttle-run": 60,
    "sit-ups": 120
  };

  const duration = testDurations[testType as keyof typeof testDurations] || 30;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (currentPhase === "recording") {
      interval = setInterval(() => {
        setTimeElapsed((prev) => {
          if (prev >= duration) {
            setCurrentPhase("complete");
            setIsRecording(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [currentPhase, duration]);

  const handleStartRecording = () => {
    setCurrentPhase("countdown");
    let countdown = 3;
    
    const countdownInterval = setInterval(() => {
      countdown--;
      if (countdown === 0) {
        clearInterval(countdownInterval);
        setCurrentPhase("recording");
        setIsRecording(true);
        setTimeElapsed(0);
      }
    }, 1000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setCurrentPhase("complete");
  };

  const handleReset = () => {
    setCurrentPhase("ready");
    setTimeElapsed(0);
    setIsRecording(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPhaseDisplay = () => {
    switch (currentPhase) {
      case "countdown":
        return (
          <div className="text-center">
            <div className="text-6xl font-bold text-[#FF9933] mb-4">3</div>
            <p className="text-[#002147]">Get ready...</p>
          </div>
        );
      case "recording":
        return (
          <div className="text-center">
            <div className="text-4xl font-bold text-[#E74C3C] mb-4">
              {formatTime(timeElapsed)}
            </div>
            <p className="text-[#002147]">Recording in progress</p>
            <Progress value={(timeElapsed / duration) * 100} className="mt-4" />
          </div>
        );
      case "complete":
        return (
          <div className="text-center">
            <div className="text-4xl font-bold text-[#28B463] mb-4">✓</div>
            <p className="text-[#002147] font-medium">Recording Complete!</p>
            <p className="text-[#002147]/70">Duration: {formatTime(timeElapsed)}</p>
          </div>
        );
      default:
        return (
          <div className="text-center">
            <div className="text-4xl font-bold text-[#002147] mb-4">📱</div>
            <p className="text-[#002147]">Position yourself in the frame</p>
            <p className="text-[#002147]/70">Tap record when ready</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] relative">
      {/* Camera View */}
      <div className="h-full bg-black relative">
        {/* Camera Feed Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60">
          {/* Bounding Box Overlay */}
          <div className="absolute inset-4 border-2 border-[#FF9933] border-dashed rounded-lg flex items-center justify-center">
            <div className="text-center text-white">
              <p className="text-lg font-medium mb-2">Stay within this frame</p>
              <p className="text-sm opacity-80">Camera will activate when recording starts</p>
            </div>
          </div>

          {/* Status Indicator */}
          {isRecording && (
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#E74C3C] text-white px-3 py-2 rounded-full">
              <Circle className="w-3 h-3 fill-current animate-pulse" />
              <span className="text-sm font-medium">REC</span>
            </div>
          )}

          {/* Time Display */}
          <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-2 rounded-full">
            <span className="text-sm font-medium">
              {formatTime(timeElapsed)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#002147]/10 p-4">
        <Card className="mb-4">
          <CardContent className="p-4">
            {getPhaseDisplay()}
          </CardContent>
        </Card>

        {/* Control Buttons */}
        <div className="flex justify-center gap-4">
          {currentPhase === "ready" && (
            <>
              <Button
                variant="outline"
                onClick={onCancel}
                className="border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleStartRecording}
                className="bg-[#FFD700] hover:bg-[#FFD700]/90 text-[#002147] px-8"
              >
                <Circle className="w-5 h-5 mr-2" />
                Record
              </Button>
            </>
          )}

          {currentPhase === "recording" && (
            <Button
              onClick={handleStopRecording}
              className="bg-[#E74C3C] hover:bg-[#E74C3C]/90 text-white px-8"
            >
              <Square className="w-5 h-5 mr-2" />
              Stop
            </Button>
          )}

          {currentPhase === "complete" && (
            <>
              <Button
                variant="outline"
                onClick={handleReset}
                className="border-[#FF9933] text-[#FF9933] hover:bg-[#FF9933] hover:text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Re-record
              </Button>
              <Button
                onClick={onComplete}
                className="bg-[#28B463] hover:bg-[#28B463]/90 text-white px-8"
              >
                Continue
              </Button>
            </>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-4 text-center">
          <p className="text-sm text-[#002147]/70">
            {currentPhase === "ready" && "Make sure you're visible in the frame before recording"}
            {currentPhase === "countdown" && "Recording will start automatically"}
            {currentPhase === "recording" && "Perform your test - stay in frame"}
            {currentPhase === "complete" && "Great job! Review your performance"}
          </p>
        </div>
      </div>
    </div>
  );
}