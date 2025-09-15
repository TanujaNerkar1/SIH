import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowLeft, MapPin, Calendar, Phone, Mail, Check, X, Play } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface AthleteProfileProps {
  athleteId: string;
  onBack: () => void;
  onApprove: (resultId: string) => void;
  onReject: (resultId: string) => void;
}

export function AthleteProfile({ athleteId, onBack, onApprove, onReject }: AthleteProfileProps) {
  const athlete = {
    name: "Arjun Sharma",
    age: 19,
    gender: "Male",
    location: "Mumbai, Maharashtra",
    phone: "+91 98765 43210",
    email: "arjun.sharma@email.com",
    joinDate: "March 15, 2024",
    totalTests: 12,
    verifiedTests: 10
  };

  const performanceHistory = [
    { date: "Mar 15", verticalJump: 65, shuttleRun: 8.5, sitUps: 38 },
    { date: "Mar 22", verticalJump: 67, shuttleRun: 8.2, sitUps: 40 },
    { date: "Mar 29", verticalJump: 70, shuttleRun: 8.0, sitUps: 42 },
    { date: "Apr 05", verticalJump: 72, shuttleRun: 7.8, sitUps: 44 },
    { date: "Apr 12", verticalJump: 75, shuttleRun: 7.6, sitUps: 45 },
    { date: "Apr 19", verticalJump: 78, shuttleRun: 7.2, sitUps: 47 }
  ];

  const pendingResults = [
    {
      id: "R001",
      test: "Vertical Jump",
      score: "78 cm",
      date: "April 19, 2024",
      status: "pending",
      aiConfidence: 96,
      flagged: false
    },
    {
      id: "R002",
      test: "Shuttle Run",
      score: "7.2s",
      date: "April 19, 2024",
      status: "pending",
      aiConfidence: 94,
      flagged: false
    }
  ];

  const testHistory = [
    { test: "Vertical Jump", score: "75 cm", date: "Apr 12", status: "verified", trend: "up" },
    { test: "Sit-Ups", score: "45 reps", date: "Apr 12", status: "verified", trend: "up" },
    { test: "Shuttle Run", score: "7.6s", date: "Apr 12", status: "verified", trend: "up" },
    { test: "Vertical Jump", score: "72 cm", date: "Apr 05", status: "verified", trend: "up" },
    { test: "Sit-Ups", score: "44 reps", date: "Apr 05", status: "verified", trend: "up" }
  ];

  return (
    <div className="min-h-screen bg-[#002147]">
      {/* Header */}
      <div className="bg-[#002147] border-b border-white/10 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">Athlete Profile</h1>
              <p className="text-white/70">Detailed performance analysis and review</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Athlete Info Card */}
        <Card className="bg-white">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#FF9933] rounded-full flex items-center justify-center">
                  <span className="text-2xl text-white">👤</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#002147]">{athlete.name}</h2>
                  <div className="flex items-center gap-4 text-[#002147]/70 mt-1">
                    <span>{athlete.age} years • {athlete.gender}</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{athlete.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[#002147]/70 mt-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {athlete.joinDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span>{athlete.phone}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span>{athlete.email}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-[#002147]">{athlete.totalTests}</div>
                    <div className="text-sm text-[#002147]/70">Total Tests</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#28B463]">{athlete.verifiedTests}</div>
                    <div className="text-sm text-[#002147]/70">Verified</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="bg-white border border-[#002147]/10">
            <TabsTrigger value="pending" className="data-[state=active]:bg-[#FF9933] data-[state=active]:text-white">
              Pending Review
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-[#28B463] data-[state=active]:text-white">
              Performance History
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-[#002147] data-[state=active]:text-white">
              Test History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <div className="space-y-4">
              {pendingResults.map((result) => (
                <Card key={result.id} className="bg-white border-l-4 border-l-[#FF9933]">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <h3 className="text-lg font-bold text-[#002147]">{result.test}</h3>
                          <Badge className="bg-[#FF9933] text-white border-none">
                            Pending Review
                          </Badge>
                          <Badge className="bg-[#28B463] text-white border-none">
                            AI: {result.aiConfidence}% Confidence
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-[#002147]/70">Score</p>
                            <p className="text-xl font-bold text-[#002147]">{result.score}</p>
                          </div>
                          <div>
                            <p className="text-sm text-[#002147]/70">Test Date</p>
                            <p className="font-medium text-[#002147]">{result.date}</p>
                          </div>
                          <div>
                            <p className="text-sm text-[#002147]/70">Video Quality</p>
                            <p className="font-medium text-[#28B463]">Excellent</p>
                          </div>
                        </div>
                        
                        {/* Video Review Section */}
                        <div className="bg-[#002147] rounded-lg p-4 mb-4">
                          <div className="flex items-center justify-center h-48 text-white">
                            <div className="text-center">
                              <Play className="w-12 h-12 mx-auto mb-2 opacity-80" />
                              <p className="font-medium">Performance Video</p>
                              <p className="text-sm opacity-60">Click to review AI analysis</p>
                            </div>
                          </div>
                        </div>

                        {/* AI Analysis */}
                        <Card className="bg-[#28B463]/10 border-[#28B463]">
                          <CardContent className="p-4">
                            <h4 className="font-medium text-[#002147] mb-2">🤖 AI Analysis Results</h4>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-[#002147]/70">Form Quality</p>
                                <p className="font-medium text-[#002147]">95%</p>
                              </div>
                              <div>
                                <p className="text-[#002147]/70">Measurement Accuracy</p>
                                <p className="font-medium text-[#002147]">98%</p>
                              </div>
                              <div>
                                <p className="text-[#002147]/70">Anomaly Detection</p>
                                <p className="font-medium text-[#28B463]">Clear</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      <div className="flex flex-col gap-3 ml-6">
                        <Button
                          onClick={() => onApprove(result.id)}
                          className="bg-[#28B463] hover:bg-[#28B463]/90 text-white px-6"
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => onReject(result.id)}
                          variant="outline"
                          className="border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white px-6"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="performance">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-[#002147]">Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceHistory}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="verticalJump" stroke="#FF9933" strokeWidth={2} name="Vertical Jump (cm)" />
                      <Line type="monotone" dataKey="sitUps" stroke="#28B463" strokeWidth={2} name="Sit-ups (reps)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="text-[#002147]">Test History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {testHistory.map((test, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-[#002147]/10 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#002147] rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">
                            {test.test === 'Vertical Jump' ? '🦘' : 
                             test.test === 'Shuttle Run' ? '🏃‍♂️' : '💪'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-[#002147]">{test.test}</p>
                          <p className="text-sm text-[#002147]/70">{test.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-bold text-[#002147]">{test.score}</p>
                        <Badge className="bg-[#28B463] text-white border-none">
                          {test.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}