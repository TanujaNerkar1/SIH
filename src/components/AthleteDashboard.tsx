import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { motion } from "motion/react";
import { TrendingUp, TrendingDown, Plus, User, Settings, Home, Target, Calendar, Flame, Zap } from "lucide-react";

interface AthleteDashboardProps {
  onStartTest: () => void;
  onProfile: () => void;
  onSettings: () => void;
  athleteName: string;
}

export function AthleteDashboard({ onStartTest, onProfile, onSettings, athleteName }: AthleteDashboardProps) {
  const performanceData = [
    {
      test: "Vertical Jump",
      lastScore: "65 cm",
      trend: "up",
      improvement: "+5%",
      icon: Target,
      color: "#28B463",
      bgGradient: "from-[#28B463]/10 to-[#28B463]/5"
    },
    {
      test: "Shuttle Run",
      lastScore: "8.2s",
      trend: "down",
      improvement: "-0.3s",
      icon: Zap,
      color: "#FF9933",
      bgGradient: "from-[#FF9933]/10 to-[#FF9933]/5"
    },
    {
      test: "Sit-Ups",
      lastScore: "42",
      trend: "up",
      improvement: "+8%",
      icon: Flame,
      color: "#FFD700",
      bgGradient: "from-[#FFD700]/10 to-[#FFD700]/5"
    }
  ];

  const badges = [
    { name: "First Test", color: "#FFD700", earned: true, icon: "🎯" },
    { name: "Consistent", color: "#28B463", earned: true, icon: "⚡" },
    { name: "Top Performer", color: "#FF9933", earned: false, icon: "🏆" }
  ];

  const quickStats = [
    { label: "Total Tests", value: "12", icon: Target },
    { label: "This Week", value: "3", icon: Calendar },
    { label: "Streak", value: "5 days", icon: Flame }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#FF9933]/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-[#FF9933]/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-32 left-10 w-40 h-40 bg-[#28B463]/5 rounded-full blur-2xl"></div>
      </div>

      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-[#002147] to-[#002147]/95 text-white p-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933]/10 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-16 h-16 bg-gradient-to-br from-[#FF9933] to-[#FFD700] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FF9933]/30"
              >
                <User className="w-8 h-8 text-white" />
              </motion.div>
              <div>
                <p className="text-white/80 text-sm">Welcome back,</p>
                <h1 className="text-2xl font-bold">{athleteName}</h1>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Badge className="bg-[#28B463] text-white border-none px-4 py-2 text-sm font-medium shadow-lg">
                Active Athlete
              </Badge>
            </motion.div>
          </div>
          
          <p className="text-white/90 text-lg">Ready to push your limits today? 💪</p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <stat.icon className="w-5 h-5 text-[#FFD700] mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="p-6 space-y-6 relative z-10 pb-24">
        {/* Performance Overview */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-6 h-6 text-[#002147]" />
            <h3 className="text-xl font-bold text-[#002147]">Performance Overview</h3>
          </div>
          
          <div className="grid gap-4">
            {performanceData.map((item, index) => (
              <motion.div
                key={item.test}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className={`border-0 shadow-lg shadow-black/5 bg-gradient-to-r ${item.bgGradient} hover:shadow-xl transition-all duration-300`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: item.color }}
                        >
                          <item.icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#002147] text-lg">{item.test}</h4>
                          <p className="text-2xl font-bold text-[#002147] mt-1">{item.lastScore}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                          item.trend === "up" ? "bg-[#28B463]/10" : "bg-[#E74C3C]/10"
                        }`}>
                          {item.trend === "up" ? (
                            <TrendingUp className="w-5 h-5 text-[#28B463]" />
                          ) : (
                            <TrendingDown className="w-5 h-5 text-[#E74C3C]" />
                          )}
                          <span className={`font-bold text-sm ${
                            item.trend === "up" ? "text-[#28B463]" : "text-[#E74C3C]"
                          }`}>
                            {item.improvement}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl shadow-black/5 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-[#002147] flex items-center gap-3 text-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-[#FFD700] to-[#FF9933] rounded-lg flex items-center justify-center">
                  <span className="text-white">🏆</span>
                </div>
                Your Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[#002147] font-medium">Progress to Next Level</span>
                  <span className="text-lg font-bold text-[#002147]">75%</span>
                </div>
                <div className="relative">
                  <Progress value={75} className="h-3 bg-[#002147]/10" />
                  <div className="absolute top-0 left-0 h-3 w-[75%] bg-gradient-to-r from-[#FFD700] to-[#FF9933] rounded-full"></div>
                </div>
                <p className="text-sm text-[#002147]/60 mt-2">425 XP to reach Level 6</p>
              </div>
              
              <div>
                <p className="text-[#002147] font-medium mb-3">Earned Badges</p>
                <div className="flex gap-3 flex-wrap">
                  {badges.map((badge, index) => (
                    <motion.div
                      key={badge.name}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.05 }}
                      className={`px-4 py-2 rounded-full text-white text-sm font-medium shadow-lg flex items-center gap-2 ${
                        badge.earned ? '' : 'opacity-50 grayscale'
                      }`}
                      style={{ backgroundColor: badge.earned ? badge.color : '#e5e7eb' }}
                    >
                      <span>{badge.icon}</span>
                      {badge.name}
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-28 right-6 z-50">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.4 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => {
              console.log("Button clicked!"); // Debug log
              onStartTest();
            }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFD700] to-[#FF9933] hover:from-[#FFD700]/90 hover:to-[#FF9933]/90 text-[#002147] shadow-2xl shadow-[#FFD700]/50 border-0 group"
          >
            <Plus className="w-7 h-7 group-hover:rotate-90 transition-transform duration-300" />
          </Button>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-[#002147]/10 shadow-2xl z-40"
      >
        <div className="flex justify-around py-4">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex flex-col items-center gap-1 text-[#FF9933] relative"
          >
            <div className="w-6 h-6 rounded-lg bg-[#FF9933]/10 flex items-center justify-center">
              <Home className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium">Home</span>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#FF9933] rounded-full"></div>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onProfile}
            className="flex flex-col items-center gap-1 text-[#002147]/60 hover:text-[#002147] transition-colors"
          >
            <div className="w-6 h-6 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium">Profile</span>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSettings}
            className="flex flex-col items-center gap-1 text-[#002147]/60 hover:text-[#002147] transition-colors"
          >
            <div className="w-6 h-6 rounded-lg flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <span className="text-xs font-medium">Settings</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}