import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { ArrowLeft, Play, CheckCircle } from "lucide-react";

interface TestInstructionsProps {
  testType: string;
  onBack: () => void;
  onStartRecording: () => void;
}

export function TestInstructions({ testType, onBack, onStartRecording }: TestInstructionsProps) {
  const [understood, setUnderstood] = useState(false);

  const testData = {
    "vertical-jump": {
      name: "Vertical Jump Test",
      icon: "🦘",
      instructions: [
        "Stand facing the camera with feet shoulder-width apart",
        "Keep your arms at your sides initially",
        "Bend your knees and swing your arms back",
        "Jump straight up as high as possible while swinging arms forward",
        "Land softly on both feet in the same position",
        "Perform 3 attempts with 30-second rest between each"
      ],
      tips: [
        "Warm up with light jumping before testing",
        "Focus on explosive upward movement",
        "Keep your body straight during the jump",
        "Use your arms to generate momentum"
      ]
    },
    "shuttle-run": {
      name: "Shuttle Run Test",
      icon: "🏃‍♂️",
      instructions: [
        "Set up two markers 5 meters apart",
        "Start behind the first marker",
        "Sprint to the second marker and touch it",
        "Turn around and sprint back to the first marker",
        "Continue for the specified duration",
        "Stay facing the camera throughout the test"
      ],
      tips: [
        "Focus on quick direction changes",
        "Maintain low body position during turns",
        "Use proper running form",
        "Keep your head up and eyes forward"
      ]
    },
    "sit-ups": {
      name: "Sit-Up Test",
      icon: "💪",
      instructions: [
        "Lie on your back with knees bent at 90 degrees",
        "Keep feet flat on the ground, hip-width apart",
        "Cross arms over chest or place behind head",
        "Engage core and lift shoulders off the ground",
        "Touch elbows to knees at the top",
        "Lower back down until shoulder blades touch ground"
      ],
      tips: [
        "Maintain steady breathing rhythm",
        "Focus on core muscles, not neck",
        "Keep feet planted throughout",
        "Maintain consistent pace"
      ]
    }
  };

  const currentTest = testData[testType as keyof typeof testData] || testData["vertical-jump"];

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-[#002147] text-white p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentTest.icon}</span>
            <div>
              <h1 className="text-xl font-bold">{currentTest.name}</h1>
              <p className="text-white/80">Test Instructions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Video Demo Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#002147] flex items-center gap-2">
              <Play className="w-5 h-5" />
              How to Perform This Test
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-[#002147] rounded-lg aspect-video flex items-center justify-center mb-4">
              <div className="text-center text-white">
                <Play className="w-12 h-12 mx-auto mb-2 opacity-80" />
                <p>Demonstration Video</p>
                <p className="text-sm opacity-60">Tap to play</p>
              </div>
            </div>
            <p className="text-sm text-[#002147]/70">
              Watch this demonstration to understand the correct form and technique.
            </p>
          </CardContent>
        </Card>

        {/* Step-by-Step Instructions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#002147]">Step-by-Step Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentTest.instructions.map((instruction, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-6 h-6 bg-[#FF9933] text-white rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-[#002147]">{instruction}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-[#28B463]/10 border-[#28B463]">
          <CardHeader>
            <CardTitle className="text-[#002147] flex items-center gap-2">
              💡 Pro Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {currentTest.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-[#002147]">
                  <CheckCircle className="w-4 h-4 text-[#28B463] mt-0.5 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Camera Setup */}
        <Card className="bg-[#FFD700]/10 border-[#FFD700]">
          <CardHeader>
            <CardTitle className="text-[#002147] flex items-center gap-2">
              📱 Camera Setup
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="w-16 h-16 mx-auto bg-[#FFD700] rounded-full flex items-center justify-center mb-2">
                  <span className="text-2xl">📐</span>
                </div>
                <p className="font-medium text-[#002147]">Position</p>
                <p className="text-sm text-[#002147]/70">2 meters away</p>
              </div>
              <div>
                <div className="w-16 h-16 mx-auto bg-[#FFD700] rounded-full flex items-center justify-center mb-2">
                  <span className="text-2xl">📱</span>
                </div>
                <p className="font-medium text-[#002147]">Orientation</p>
                <p className="text-sm text-[#002147]/70">Portrait mode</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Confirmation */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Checkbox 
                id="understood" 
                checked={understood}
                onCheckedChange={(checked) => setUnderstood(checked as boolean)}
              />
              <label htmlFor="understood" className="text-[#002147] leading-relaxed">
                I understand the instructions and am ready to perform the test with proper form and camera setup.
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Start Button */}
        <Button
          onClick={onStartRecording}
          disabled={!understood}
          className="w-full bg-[#FFD700] hover:bg-[#FFD700]/90 text-[#002147] font-medium py-3 disabled:opacity-50"
        >
          <Play className="w-5 h-5 mr-2" />
          Start Recording
        </Button>
      </div>
    </div>
  );
}