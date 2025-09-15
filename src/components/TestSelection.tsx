import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Target, Zap, Users, TrendingUp, Lightbulb, CheckCircle } from "lucide-react";

interface TestSelectionProps {
  onBack: () => void;
  onSelectTest: (testType: string) => void;
}

export function TestSelection({ onBack, onSelectTest }: TestSelectionProps) {
  const tests = [
    {
      id: "vertical-jump",
      name: "Vertical Jump Test",
      description: "Measure your explosive leg power and jumping ability",
      icon: Target,
      duration: "2-3 min",
      difficulty: "Beginner",
      participants: "12.4K",
      avgScore: "65 cm",
      color: "#28B463",
      gradient: "from-[#28B463] to-[#28B463]/80"
    },
    {
      id: "shuttle-run",
      name: "Shuttle Run Test", 
      description: "Test your agility and speed with directional changes",
      icon: Zap,
      duration: "3-4 min",
      difficulty: "Intermediate",
      participants: "8.2K",
      avgScore: "8.1s",
      color: "#FF9933",
      gradient: "from-[#FF9933] to-[#FFD700]"
    },
    {
      id: "sit-ups",
      name: "Sit-Up Test",
      description: "Measure your core strength and muscular endurance",
      icon: TrendingUp,
      duration: "2 min",
      difficulty: "Beginner",
      participants: "15.6K",
      avgScore: "42 reps",
      color: "#FFD700",
      gradient: "from-[#FFD700] to-[#FF9933]"
    }
  ];

  const tips = [
    { icon: CheckCircle, text: "Ensure good lighting for video recording" },
    { icon: CheckCircle, text: "Have at least 2 meters of space around you" },
    { icon: CheckCircle, text: "Warm up properly before testing" },
    { icon: CheckCircle, text: "Follow instructions carefully for accurate results" }
  ];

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
          <div className="flex items-center gap-4 mb-3">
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
            <div>
              <h1 className="text-2xl font-bold">Select Your Test</h1>
              <p className="text-white/80">Choose a fitness test to showcase your skills</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="p-6 space-y-6 relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-gradient-to-r from-[#002147]/10 to-[#FF9933]/10 rounded-2xl p-4 border border-white/20 backdrop-blur-sm"
        >
          <p className="text-[#002147] font-medium text-center">
            Ready to test your limits? Select from our AI-powered assessments below.
          </p>
        </motion.div>

        {/* Test Cards */}
        <div className="space-y-4">
          {tests.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <Card className="border-0 shadow-xl shadow-black/5 hover:shadow-2xl transition-all duration-500 bg-white/90 backdrop-blur-sm overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${test.gradient}`}></div>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${test.gradient}`}
                      >
                        <test.icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <div className="flex-1">
                        <CardTitle className="text-[#002147] text-xl group-hover:text-[#FF9933] transition-colors">
                          {test.name}
                        </CardTitle>
                        <CardDescription className="text-[#002147]/70 mt-1 text-base">
                          {test.description}
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  {/* Test Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#002147]/5 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-sm text-[#002147]/70 mb-1">
                        <Clock className="w-4 h-4" />
                        <span>Duration</span>
                      </div>
                      <div className="font-bold text-[#002147]">{test.duration}</div>
                    </div>
                    
                    <div className="bg-[#002147]/5 rounded-xl p-3">
                      <div className="flex items-center gap-2 text-sm text-[#002147]/70 mb-1">
                        <Target className="w-4 h-4" />
                        <span>Level</span>
                      </div>
                      <div className="font-bold text-[#002147]">{test.difficulty}</div>
                    </div>
                  </div>

                  {/* Community Stats */}
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-[#FF9933]/5 to-[#28B463]/5 rounded-xl">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#002147]/70" />
                      <span className="text-sm text-[#002147]/70">{test.participants} participants</span>
                    </div>
                    <div className="text-sm text-[#002147]/70">
                      Avg: <span className="font-bold text-[#002147]">{test.avgScore}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={() => onSelectTest(test.id)}
                      className={`w-full h-12 bg-gradient-to-r ${test.gradient} hover:opacity-90 text-white font-semibold text-lg shadow-lg border-0 group`}
                    >
                      <Zap className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
                      Start {test.name}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-gradient-to-br from-[#28B463]/10 to-[#28B463]/5 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#002147]">Pro Tips for Success</h3>
              </div>
              
              <div className="grid gap-3">
                {tips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <tip.icon className="w-5 h-5 text-[#28B463] mt-0.5 flex-shrink-0" />
                    <span className="text-[#002147] leading-relaxed">{tip.text}</span>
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