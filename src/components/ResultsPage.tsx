import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { CheckCircle, TrendingUp, RotateCcw, Upload, Star } from "lucide-react";

interface ResultsPageProps {
  testType: string;
  onSubmit: () => void;
  onRerecord: () => void;
  onHome: () => void;
}

export function ResultsPage({ testType, onSubmit, onRerecord, onHome }: ResultsPageProps) {
  const results = {
    "vertical-jump": {
      name: "Vertical Jump",
      icon: "🦘",
      score: "68 cm",
      improvement: "+3 cm",
      percentile: 87,
      ageGroup: "18-25 years",
      feedback: "Excellent jump! You're in the top 15% of your age group.",
      breakdown: [
        { metric: "Jump Height", value: "68 cm", status: "excellent" },
        { metric: "Form Quality", value: "95%", status: "excellent" },
        { metric: "Landing Stability", value: "92%", status: "good" }
      ]
    },
    "shuttle-run": {
      name: "Shuttle Run",
      icon: "🏃‍♂️",
      score: "7.8s",
      improvement: "-0.4s",
      percentile: 92,
      ageGroup: "18-25 years",
      feedback: "Outstanding agility! You've improved significantly.",
      breakdown: [
        { metric: "Average Speed", value: "7.8s", status: "excellent" },
        { metric: "Turn Efficiency", value: "89%", status: "good" },
        { metric: "Consistency", value: "96%", status: "excellent" }
      ]
    },
    "sit-ups": {
      name: "Sit-Up Test",
      icon: "💪",
      score: "45 reps",
      improvement: "+3 reps",
      percentile: 78,
      ageGroup: "18-25 years",
      feedback: "Great core strength! Keep up the consistent training.",
      breakdown: [
        { metric: "Total Reps", value: "45", status: "good" },
        { metric: "Form Quality", value: "88%", status: "good" },
        { metric: "Pace Consistency", value: "91%", status: "excellent" }
      ]
    }
  };

  const currentResult = results[testType as keyof typeof results] || results["vertical-jump"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "#28B463";
      case "good": return "#FF9933";
      case "fair": return "#FFD700";
      default: return "#E74C3C";
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <div className="bg-[#002147] text-white p-4">
        <div className="text-center">
          <div className="text-4xl mb-2">{currentResult.icon}</div>
          <h1 className="text-xl font-bold">{currentResult.name} Results</h1>
          <p className="text-white/80">AI-Verified Performance Analysis</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Main Result Card */}
        <Card className="border-2 border-[#28B463] bg-gradient-to-br from-[#28B463]/10 to-white">
          <CardContent className="p-6 text-center">
            <div className="mb-4">
              <Badge className="bg-[#28B463] text-white border-none mb-3">
                <CheckCircle className="w-3 h-3 mr-1" />
                AI Verified
              </Badge>
            </div>
            <div className="text-4xl font-bold text-[#002147] mb-2">
              {currentResult.score}
            </div>
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#28B463]" />
              <span className="text-lg font-medium text-[#28B463]">
                {currentResult.improvement}
              </span>
              <span className="text-[#002147]/70">from last test</span>
            </div>
            <p className="text-[#002147] font-medium">{currentResult.feedback}</p>
          </CardContent>
        </Card>

        {/* Benchmark Comparison */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#002147] flex items-center gap-2">
              📊 Performance Ranking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[#002147]">
                    Your percentile ({currentResult.ageGroup})
                  </span>
                  <span className="font-bold text-[#002147]">
                    {currentResult.percentile}th percentile
                  </span>
                </div>
                <Progress value={currentResult.percentile} className="h-3" />
                <p className="text-sm text-[#002147]/70 mt-2">
                  You performed better than {currentResult.percentile}% of athletes in your age group
                </p>
              </div>
              
              {/* Percentile Markers */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-[#E74C3C]/10 p-2 rounded">
                  <div className="font-medium text-[#E74C3C]">0-50th</div>
                  <div className="text-[#002147]/70">Below Average</div>
                </div>
                <div className="bg-[#FF9933]/10 p-2 rounded">
                  <div className="font-medium text-[#FF9933]">50-80th</div>
                  <div className="text-[#002147]/70">Above Average</div>
                </div>
                <div className="bg-[#28B463]/10 p-2 rounded">
                  <div className="font-medium text-[#28B463]">80-100th</div>
                  <div className="text-[#002147]/70">Elite</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-[#002147]">Performance Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentResult.breakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-[#002147]">{item.metric}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#002147]">{item.value}</span>
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getStatusColor(item.status) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievement Badge */}
        <Card className="bg-[#FFD700]/10 border-[#FFD700]">
          <CardContent className="p-4 text-center">
            <Star className="w-8 h-8 text-[#FFD700] mx-auto mb-2" />
            <h3 className="font-medium text-[#002147] mb-1">Achievement Unlocked!</h3>
            <p className="text-sm text-[#002147]/70">Personal Best - {currentResult.name}</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={onSubmit}
            className="w-full bg-[#FFD700] hover:bg-[#FFD700]/90 text-[#002147] font-medium py-3"
          >
            <Upload className="w-5 h-5 mr-2" />
            Submit to SAI
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onRerecord}
              variant="outline"
              className="border-[#FF9933] text-[#FF9933] hover:bg-[#FF9933] hover:text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Re-record
            </Button>
            <Button
              onClick={onHome}
              variant="outline"
              className="border-[#002147] text-[#002147] hover:bg-[#002147] hover:text-white"
            >
              Back to Home
            </Button>
          </div>
        </div>

        {/* Next Steps */}
        <Card className="bg-[#28B463]/10 border-[#28B463]">
          <CardContent className="p-4">
            <h3 className="font-medium text-[#002147] mb-2">🎯 What's Next?</h3>
            <ul className="text-sm text-[#002147]/80 space-y-1">
              <li>• Your results have been saved to your profile</li>
              <li>• SAI scouts will review submitted performances</li>
              <li>• Continue training to improve your scores</li>
              <li>• Try other tests to showcase different abilities</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}