import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { motion } from "motion/react";
import { Users, TrendingUp, AlertTriangle, Award, Eye, Check, X, Shield, Search, Filter, BarChart3 } from "lucide-react";

interface OfficialDashboardProps {
  onViewAthlete: (athleteId: string) => void;
  onLogout: () => void;
}

export function OfficialDashboard({ onViewAthlete, onLogout }: OfficialDashboardProps) {
  const stats = {
    totalAthletes: 12468,
    testsSubmitted: 45892,
    topRegion: "Maharashtra",
    flaggedVideos: 23
  };

  const leaderboard = [
    { rank: 1, name: "Arjun Sharma", age: 19, test: "Vertical Jump", score: "78 cm", location: "Mumbai, MH", trend: "+12%" },
    { rank: 2, name: "Priya Patel", age: 21, test: "Shuttle Run", score: "7.2s", location: "Ahmedabad, GJ", trend: "+8%" },
    { rank: 3, name: "Rahul Singh", age: 20, test: "Sit-Ups", score: "52 reps", location: "Delhi, DL", trend: "+15%" },
    { rank: 4, name: "Sneha Reddy", age: 18, test: "Vertical Jump", score: "72 cm", location: "Hyderabad, TS", trend: "+5%" },
    { rank: 5, name: "Vikash Kumar", age: 22, test: "Shuttle Run", score: "7.4s", location: "Patna, BR", trend: "+3%" }
  ];

  const flaggedVideos = [
    { id: "F001", athlete: "Rohit Gupta", test: "Vertical Jump", reason: "Inconsistent motion tracking", priority: "high", timestamp: "14:23" },
    { id: "F002", athlete: "Anjali Joshi", test: "Sit-Ups", reason: "Form discrepancy detected", priority: "medium", timestamp: "13:45" },
    { id: "F003", athlete: "Kiran Yadav", test: "Shuttle Run", reason: "Unusual performance spike", priority: "high", timestamp: "12:30" }
  ];

  const recentSubmissions = [
    { id: "S001", athlete: "Manish Verma", test: "Vertical Jump", score: "65 cm", status: "verified", time: "2 min ago", confidence: 96 },
    { id: "S002", athlete: "Deepika Nair", test: "Sit-Ups", score: "38 reps", status: "pending", time: "5 min ago", confidence: 94 },
    { id: "S003", athlete: "Ravi Krishnan", test: "Shuttle Run", score: "8.1s", status: "verified", time: "12 min ago", confidence: 98 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002147] to-[#002147]/95 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#FF9933]/20 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#28B463]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-[#002147]/90 backdrop-blur-lg border-b border-white/10 p-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF9933] to-[#FFD700] rounded-xl flex items-center justify-center shadow-xl">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">SAI Talent Scout Dashboard</h1>
                <p className="text-white/70 text-lg">Official Performance Analysis Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge className="bg-gradient-to-r from-[#28B463] to-[#28B463]/80 text-white border-none px-4 py-2 text-sm font-medium shadow-lg">
                  <Shield className="w-3 h-3 mr-2" />
                  Official Access
                </Badge>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={onLogout}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  Logout
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto p-6 space-y-8 relative z-10">
        {/* Statistics Overview */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <motion.div whileHover={{ scale: 1.02 }} className="group">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl group-hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#002147]/70 text-sm font-medium">Total Athletes</p>
                    <p className="text-3xl font-bold text-[#002147] mt-1">{stats.totalAthletes.toLocaleString()}</p>
                    <p className="text-[#28B463] text-sm font-medium mt-1">+12% this month</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FF9933] to-[#FF9933]/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.02 }} className="group">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl group-hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#002147]/70 text-sm font-medium">Tests Submitted</p>
                    <p className="text-3xl font-bold text-[#002147] mt-1">{stats.testsSubmitted.toLocaleString()}</p>
                    <p className="text-[#28B463] text-sm font-medium mt-1">+28% this month</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.02 }} className="group">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl group-hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#002147]/70 text-sm font-medium">Top Region</p>
                    <p className="text-2xl font-bold text-[#002147] mt-1">{stats.topRegion}</p>
                    <p className="text-[#FF9933] text-sm font-medium mt-1">Leading performance</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#FFD700] to-[#FF9933] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.02 }} className="group">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl border-l-4 border-l-[#E74C3C] group-hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#002147]/70 text-sm font-medium">Flagged Videos</p>
                    <p className="text-3xl font-bold text-[#E74C3C] mt-1">{stats.flaggedVideos}</p>
                    <p className="text-[#E74C3C] text-sm font-medium mt-1">Requires attention</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#E74C3C] to-[#E74C3C]/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <AlertTriangle className="w-7 h-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Main Content Tabs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Tabs defaultValue="leaderboard" className="space-y-6">
            <div className="flex items-center justify-between">
              <TabsList className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-2">
                <TabsTrigger 
                  value="leaderboard" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#FF9933] data-[state=active]:to-[#FFD700] data-[state=active]:text-white data-[state=active]:shadow-lg px-6 py-2 font-medium"
                >
                  🏆 Top Performers
                </TabsTrigger>
                <TabsTrigger 
                  value="flagged" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#E74C3C] data-[state=active]:to-[#E74C3C]/90 data-[state=active]:text-white data-[state=active]:shadow-lg px-6 py-2 font-medium"
                >
                  ⚠️ Review Queue
                </TabsTrigger>
                <TabsTrigger 
                  value="recent" 
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#28B463] data-[state=active]:to-[#28B463]/90 data-[state=active]:text-white data-[state=active]:shadow-lg px-6 py-2 font-medium"
                >
                  📋 Recent Activity
                </TabsTrigger>
              </TabsList>

              <div className="flex gap-3">
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 backdrop-blur-sm">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </div>

            <TabsContent value="leaderboard">
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="pb-4">
                  <CardTitle className="text-[#002147] flex items-center gap-3 text-xl">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#FFD700] to-[#FF9933] rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    National Leaderboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-[#002147]/10">
                        <TableHead className="text-[#002147] font-semibold">Rank</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Athlete</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Age</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Test</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Score</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Location</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Trend</TableHead>
                        <TableHead className="text-[#002147] font-semibold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leaderboard.map((athlete, index) => (
                        <motion.tr
                          key={athlete.rank}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.1 * index, duration: 0.4 }}
                          className="border-[#002147]/5 hover:bg-[#002147]/5 transition-colors"
                        >
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg ${
                                athlete.rank === 1 ? 'bg-gradient-to-br from-[#FFD700] to-[#FF9933] text-white' :
                                athlete.rank === 2 ? 'bg-gradient-to-br from-[#C0C0C0] to-[#A0A0A0] text-white' :
                                athlete.rank === 3 ? 'bg-gradient-to-br from-[#CD7F32] to-[#B8860B] text-white' :
                                'bg-gradient-to-br from-[#002147] to-[#002147]/80 text-white'
                              }`}>
                                {athlete.rank}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold text-[#002147]">{athlete.name}</TableCell>
                          <TableCell className="text-[#002147]">{athlete.age}</TableCell>
                          <TableCell className="text-[#002147]">{athlete.test}</TableCell>
                          <TableCell className="font-bold text-[#28B463] text-lg">{athlete.score}</TableCell>
                          <TableCell className="text-[#002147]">{athlete.location}</TableCell>
                          <TableCell>
                            <Badge className="bg-[#28B463]/10 text-[#28B463] border-[#28B463]/20">
                              {athlete.trend}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              onClick={() => onViewAthlete(athlete.rank.toString())}
                              className="bg-gradient-to-r from-[#FF9933] to-[#FFD700] hover:from-[#FF9933]/90 hover:to-[#FFD700]/90 text-white border-0 shadow-lg"
                            >
                              <Eye className="w-3 h-3 mr-2" />
                              View Profile
                            </Button>
                          </TableCell>
                        </motion.tr>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="flagged">
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#002147] flex items-center gap-3 text-xl">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#E74C3C] to-[#E74C3C]/80 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    Videos Requiring Review
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {flaggedVideos.map((video, index) => (
                      <motion.div
                        key={video.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 * index, duration: 0.4 }}
                        className="border border-[#E74C3C]/20 rounded-xl p-6 bg-gradient-to-r from-[#E74C3C]/5 to-transparent hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <Badge className={`${
                                video.priority === 'high' 
                                  ? 'bg-gradient-to-r from-[#E74C3C] to-[#E74C3C]/90' 
                                  : 'bg-gradient-to-r from-[#FF9933] to-[#FFD700]'
                              } text-white border-none px-3 py-1 font-medium shadow-lg`}>
                                {video.priority.toUpperCase()} PRIORITY
                              </Badge>
                              <span className="font-bold text-[#002147] text-lg">{video.athlete}</span>
                              <span className="text-[#002147]/70">• {video.test}</span>
                              <span className="text-[#002147]/50 text-sm">• {video.timestamp}</span>
                            </div>
                            <p className="text-[#002147]/80 bg-white/50 rounded-lg p-3 border-l-4 border-[#E74C3C]">
                              <strong>Issue:</strong> {video.reason}
                            </p>
                          </div>
                          <div className="flex gap-3 ml-6">
                            <Button
                              size="sm"
                              onClick={() => onViewAthlete(video.id)}
                              className="bg-gradient-to-r from-[#FF9933] to-[#FFD700] hover:from-[#FF9933]/90 hover:to-[#FFD700]/90 text-white border-0 shadow-lg px-6"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Review Video
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="recent">
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#002147] flex items-center gap-3 text-xl">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    Recent Submissions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentSubmissions.map((submission, index) => (
                      <motion.div
                        key={submission.id}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 * index, duration: 0.4 }}
                        className="border border-[#002147]/10 rounded-xl p-6 hover:shadow-lg transition-all duration-300 bg-gradient-to-r from-white to-[#F5F5F5]"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <span className="font-bold text-[#002147] text-lg">{submission.athlete}</span>
                              <span className="text-[#002147]/70">• {submission.test}</span>
                              <Badge className={`${
                                submission.status === 'verified' 
                                  ? 'bg-gradient-to-r from-[#28B463] to-[#28B463]/90' 
                                  : 'bg-gradient-to-r from-[#FF9933] to-[#FFD700]'
                              } text-white border-none px-3 py-1 font-medium shadow-lg`}>
                                {submission.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-6">
                              <div className="bg-[#002147]/5 rounded-lg p-3">
                                <span className="text-sm text-[#002147]/70">Score: </span>
                                <span className="font-bold text-[#002147] text-lg">{submission.score}</span>
                              </div>
                              <div className="bg-[#28B463]/10 rounded-lg p-3">
                                <span className="text-sm text-[#002147]/70">AI Confidence: </span>
                                <span className="font-bold text-[#28B463]">{submission.confidence}%</span>
                              </div>
                              <span className="text-sm text-[#002147]/60">{submission.time}</span>
                            </div>
                          </div>
                          <div className="flex gap-3 ml-6">
                            {submission.status === 'pending' ? (
                              <>
                                <Button size="sm" variant="outline" className="border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white">
                                  <X className="w-3 h-3 mr-2" />
                                  Reject
                                </Button>
                                <Button size="sm" className="bg-gradient-to-r from-[#28B463] to-[#28B463]/90 hover:from-[#28B463]/90 hover:to-[#28B463]/80 text-white border-0 shadow-lg">
                                  <Check className="w-3 h-3 mr-2" />
                                  Approve
                                </Button>
                              </>
                            ) : (
                              <Button
                                size="sm"
                                onClick={() => onViewAthlete(submission.id)}
                                className="bg-gradient-to-r from-[#FF9933] to-[#FFD700] hover:from-[#FF9933]/90 hover:to-[#FFD700]/90 text-white border-0 shadow-lg"
                              >
                                <Eye className="w-3 h-3 mr-2" />
                                View Details
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}