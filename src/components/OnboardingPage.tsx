import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { motion } from "motion/react";
import { Zap, Camera, Trophy, ArrowRight, Sparkles } from "lucide-react";

interface OnboardingPageProps {
  onSignUp: () => void;
  onLogin: () => void;
  onSkip: () => void;
}

export function OnboardingPage({ onSignUp, onLogin, onSkip }: OnboardingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F5] via-[#F5F5F5] to-[#FF9933]/10 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FF9933]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#28B463]/5 rounded-full blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md space-y-8 relative z-10"
      >
        {/* Logo and Title */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="relative mb-6">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#FF9933] to-[#FFD700] rounded-2xl flex items-center justify-center shadow-xl shadow-[#FF9933]/20">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-1 -right-1 w-6 h-6 bg-[#28B463] rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-3 h-3 text-white" />
            </motion.div>
          </div>
          <h1 className="text-3xl font-bold text-[#002147] mb-3 leading-tight">
            Unlock Your Athletic Potential
          </h1>
          <p className="text-[#002147]/70 text-lg leading-relaxed">
            Train smart with AI-powered performance analysis and connect with SAI scouts
          </p>
        </motion.div>

        {/* Features Grid */}
        <Card className="border-0 shadow-xl shadow-black/5 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-3 gap-6 mb-6">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#28B463]/20">
                  <Camera className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm font-medium text-[#002147]">Record Tests</p>
                <p className="text-xs text-[#002147]/60 mt-1">High-quality recording</p>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-[#FFD700] to-[#FF9933] rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FFD700]/20">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm font-medium text-[#002147]">AI Analysis</p>
                <p className="text-xs text-[#002147]/60 mt-1">Instant feedback</p>
              </motion.div>
              
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-14 h-14 mx-auto bg-gradient-to-br from-[#FF9933] to-[#E74C3C] rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#FF9933]/20">
                  <Trophy className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm font-medium text-[#002147]">Get Scouted</p>
                <p className="text-xs text-[#002147]/60 mt-1">National recognition</p>
              </motion.div>
            </div>
            
            {/* Stats */}
            <div className="bg-gradient-to-r from-[#002147]/5 to-[#FF9933]/5 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-[#002147]">12K+</div>
                  <div className="text-xs text-[#002147]/60">Athletes</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-[#002147]">45K+</div>
                  <div className="text-xs text-[#002147]/60">Tests</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-[#002147]">98%</div>
                  <div className="text-xs text-[#002147]/60">Accuracy</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="space-y-4"
        >
          <Button 
            onClick={onSignUp}
            className="w-full h-14 bg-gradient-to-r from-[#FFD700] to-[#FF9933] hover:from-[#FFD700]/90 hover:to-[#FF9933]/90 text-[#002147] font-semibold text-lg shadow-xl shadow-[#FFD700]/30 border-0 group"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
          
          <Button 
            onClick={onLogin}
            variant="outline"
            className="w-full h-12 border-2 border-[#002147]/20 text-[#002147] hover:bg-[#002147] hover:text-white font-medium backdrop-blur-sm bg-white/50"
          >
            Already have an account? Log In
          </Button>
          
          <Button 
            onClick={onSkip}
            variant="ghost"
            className="w-full text-[#002147]/70 hover:text-[#002147] hover:bg-[#002147]/5 font-medium"
          >
            Continue as Guest
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center text-xs text-[#002147]/50"
        >
          Powered by Sports Authority of India (SAI)
        </motion.div>
      </motion.div>
    </div>
  );
}