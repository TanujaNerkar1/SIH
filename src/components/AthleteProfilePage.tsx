import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail,
  Target,
  Trophy,
  TrendingUp,
  Edit,
  Share2,
  Star,
  Award,
  Flame,
  Zap
} from "lucide-react";

interface AthleteProfilePageProps {
  onBack: () => void;
  onSettings: () => void;
  athleteName: string;
}

export function AthleteProfilePage({ onBack, onSettings, athleteName }: AthleteProfilePageProps) {
  const profileData = {
    name: athleteName,
    age: 21,
    location: "Mumbai, Maharashtra",
    phone: "+91 98765 43210",
    email: "rahul.kumar@email.com",
    joinDate: "March 15, 2024",
    level: 5,
    totalXP: 2450,
    nextLevelXP: 3000,
    rank: 342,
    totalAthletes: 12468
  };

  const stats = [
    { label: "Tests Completed", value: "24", icon: Target, change: "+3 this week" },
    { label: "Best Rank", value: "#127", icon: Award, change: "Personal best" },
    { label: "Current Streak", value: "12 days", icon: Flame, change: "Keep going!" },
    { label: "Total Score", value: "2,450", icon: Star, change: "+180 this month" }
  ];

  const recentTests = [
    { 
      test: "Vertical Jump", 
      score: "78 cm", 
      date: "2 days ago", 
      rank: 23, 
      trend: "up",
      improvement: "+8%"
    },
    { 
      test: "Shuttle Run", 
      score: "7.2s", 
      date: "5 days ago", 
      rank: 45, 
      trend: "up",
      improvement: "+12%"
    },
    { 
      test: "Sit-Ups", 
      score: "52 reps", 
      date: "1 week ago", 
      rank: 67, 
      trend: "up",
      improvement: "+5%"
    }
  ];

  const achievements = [
    { name: "First Test", description: "Completed your first fitness test", earned: true, rarity: "common" },
    { name: "Consistent Performer", description: "Completed tests for 7 consecutive days", earned: true, rarity: "rare" },
    { name: "Top 100", description: "Reached top 100 in any test category", earned: true, rarity: "epic" },
    { name: "Perfect Form", description: "Achieved 100% form rating", earned: false, rarity: "legendary" },
    { name: "Elite Athlete", description: "Reach top 10 in national rankings", earned: false, rarity: "legendary" }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common": return "#28B463";
      case "rare": return "#FF9933";
      case "epic": return "#FFD700";
      case "legendary": return "#E74C3C";
      default: return "#002147";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] to-[#FF9933]/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-[#FF9933]/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-40 left-10 w-40 h-40 bg-[#28B463]/5 rounded-full blur-2xl"></div>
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
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={onBack}
                className="text-white hover:bg-white/10 rounded-xl"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </motion.div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">My Profile</h1>
              <p className="text-white/80">Track your progress and achievements</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onSettings}
                variant="ghost"
                className="text-white hover:bg-white/10"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="p-6 space-y-6 relative z-10 pb-24">
        {/* Profile Header Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="w-20 h-20 bg-gradient-to-br from-[#FF9933] to-[#FFD700] rounded-2xl flex items-center justify-center shadow-xl"
                >
                  <User className="w-10 h-10 text-white" />
                </motion.div>
                
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#002147] mb-1">{profileData.name}</h2>
                  <div className="flex items-center gap-4 text-[#002147]/70 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{profileData.age} years</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{profileData.location}</span>
                    </div>
                  </div>
                  
                  {/* Level Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[#002147] font-medium">Level {profileData.level}</span>
                      <span className="text-sm text-[#002147]/70">
                        {profileData.totalXP} / {profileData.nextLevelXP} XP
                      </span>
                    </div>
                    <div className="relative">
                      <Progress value={(profileData.totalXP / profileData.nextLevelXP) * 100} className="h-2" />
                      <div className="absolute top-0 left-0 h-2 bg-gradient-to-r from-[#FFD700] to-[#FF9933] rounded-full" 
                           style={{ width: `${(profileData.totalXP / profileData.nextLevelXP) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="outline" className="border-[#FF9933] text-[#FF9933] hover:bg-[#FF9933] hover:text-white">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </motion.div>
              </div>

              <Separator className="my-6" />

              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-[#002147]/70">
                  <Phone className="w-4 h-4" />
                  <span>{profileData.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-[#002147]/70">
                  <Mail className="w-4 h-4" />
                  <span>{profileData.email}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#FF9933]/10 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-[#FF9933]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-2xl font-bold text-[#002147]">{stat.value}</p>
                      <p className="text-sm text-[#002147]/70">{stat.label}</p>
                      <p className="text-xs text-[#28B463] font-medium">{stat.change}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Tests */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-[#002147] flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#28B463]" />
                Recent Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTests.map((test, index) => (
                  <motion.div
                    key={test.test}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-[#F5F5F5] to-white rounded-2xl border border-[#002147]/5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#002147]">{test.test}</h4>
                        <p className="text-sm text-[#002147]/70">{test.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-[#002147]">{test.score}</p>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-[#28B463]/10 text-[#28B463] border-[#28B463]/20 text-xs">
                          Rank #{test.rank}
                        </Badge>
                        <span className="text-xs text-[#28B463] font-medium">{test.improvement}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-[#002147] flex items-center gap-3">
                <Trophy className="w-6 h-6 text-[#FFD700]" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                      achievement.earned 
                        ? 'bg-gradient-to-r from-[#FFD700]/10 to-[#FF9933]/10 border-[#FFD700]/20' 
                        : 'bg-[#F5F5F5] border-[#002147]/10 opacity-60'
                    }`}
                  >
                    <div 
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        achievement.earned ? 'shadow-lg' : 'opacity-50'
                      }`}
                      style={{ backgroundColor: achievement.earned ? getRarityColor(achievement.rarity) : '#e5e7eb' }}
                    >
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#002147]">{achievement.name}</h4>
                      <p className="text-sm text-[#002147]/70">{achievement.description}</p>
                    </div>
                    <Badge 
                      className="border-none text-white"
                      style={{ backgroundColor: getRarityColor(achievement.rarity) }}
                    >
                      {achievement.rarity}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}