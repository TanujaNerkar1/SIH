import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Shield, 
  Smartphone,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight,
  Camera,
  Volume2,
  Moon,
  Languages,
  Database,
  FileText,
  Star,
  MessageSquare
} from "lucide-react";

interface SettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
}

export function SettingsPage({ onBack, onLogout }: SettingsPageProps) {
  const [notifications, setNotifications] = useState({
    testReminders: true,
    achievements: true,
    weeklyReport: false,
    marketing: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    shareResults: true,
    analytics: true
  });

  const [preferences, setPreferences] = useState({
    darkMode: false,
    language: "English",
    units: "Metric"
  });

  const settingSections = [
    {
      title: "Account",
      icon: User,
      items: [
        { name: "Personal Information", description: "Update your profile details", action: "navigate" },
        { name: "Change Password", description: "Update your account password", action: "navigate" },
        { name: "Linked Accounts", description: "Connect social media accounts", action: "navigate" }
      ]
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        { 
          name: "Test Reminders", 
          description: "Get notified about upcoming tests",
          type: "toggle",
          value: notifications.testReminders,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, testReminders: value }))
        },
        { 
          name: "Achievement Alerts", 
          description: "Celebrate your milestones",
          type: "toggle",
          value: notifications.achievements,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, achievements: value }))
        },
        { 
          name: "Weekly Reports", 
          description: "Summary of your weekly progress",
          type: "toggle",
          value: notifications.weeklyReport,
          onChange: (value: boolean) => setNotifications(prev => ({ ...prev, weeklyReport: value }))
        }
      ]
    },
    {
      title: "Privacy & Security",
      icon: Shield,
      items: [
        { 
          name: "Profile Visibility", 
          description: "Make your profile visible to others",
          type: "toggle",
          value: privacy.profileVisible,
          onChange: (value: boolean) => setPrivacy(prev => ({ ...prev, profileVisible: value }))
        },
        { 
          name: "Share Test Results", 
          description: "Allow sharing of your performance",
          type: "toggle",
          value: privacy.shareResults,
          onChange: (value: boolean) => setPrivacy(prev => ({ ...prev, shareResults: value }))
        },
        { name: "Data & Privacy", description: "Manage your data preferences", action: "navigate" },
        { name: "Security Settings", description: "Two-factor authentication & more", action: "navigate" }
      ]
    },
    {
      title: "App Preferences",
      icon: Smartphone,
      items: [
        { 
          name: "Dark Mode", 
          description: "Switch to dark theme",
          type: "toggle",
          value: preferences.darkMode,
          onChange: (value: boolean) => setPreferences(prev => ({ ...prev, darkMode: value }))
        },
        { name: "Language", description: "Choose your preferred language", action: "navigate", value: preferences.language },
        { name: "Units", description: "Metric or Imperial measurements", action: "navigate", value: preferences.units },
        { name: "Camera Quality", description: "Video recording settings", action: "navigate" }
      ]
    }
  ];

  const supportItems = [
    { name: "Help Center", icon: HelpCircle, description: "Get answers to common questions" },
    { name: "Contact Support", icon: MessageSquare, description: "Reach out to our support team" },
    { name: "Rate App", icon: Star, description: "Share your feedback on app stores" },
    { name: "Terms of Service", icon: FileText, description: "Read our terms and conditions" },
    { name: "Privacy Policy", icon: Database, description: "Understand how we protect your data" }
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
          <div className="flex items-center gap-4">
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
              <h1 className="text-2xl font-bold">Settings</h1>
              <p className="text-white/80">Customize your app experience</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="p-6 space-y-6 relative z-10 pb-24">
        {/* Settings Sections */}
        {settingSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + sectionIndex * 0.1, duration: 0.6 }}
          >
            <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-[#002147] flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#FF9933] to-[#FFD700] rounded-lg flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-white" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {section.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 + sectionIndex * 0.1 + itemIndex * 0.05, duration: 0.4 }}
                    className="flex items-center justify-between p-4 hover:bg-[#F5F5F5] rounded-xl transition-colors group"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-[#002147] group-hover:text-[#FF9933] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-sm text-[#002147]/70">{item.description}</p>
                      {'value' in item && item.value && item.action === 'navigate' && (
                        <p className="text-sm text-[#FF9933] font-medium">{item.value}</p>
                      )}
                    </div>
                    
                    {item.type === 'toggle' && 'onChange' in item && (
                      <Switch 
                        checked={item.value as boolean}
                        onCheckedChange={item.onChange}
                      />
                    )}
                    
                    {item.action === 'navigate' && (
                      <ChevronRight className="w-5 h-5 text-[#002147]/40 group-hover:text-[#FF9933] transition-colors" />
                    )}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* App Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-[#002147] flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#28B463] to-[#28B463]/80 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                Support & About
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {supportItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.05, duration: 0.4 }}
                  className="flex items-center justify-between p-4 hover:bg-[#F5F5F5] rounded-xl transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#002147]/10 rounded-xl flex items-center justify-center group-hover:bg-[#FF9933]/10 transition-colors">
                      <item.icon className="w-5 h-5 text-[#002147] group-hover:text-[#FF9933] transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-medium text-[#002147] group-hover:text-[#FF9933] transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-sm text-[#002147]/70">{item.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#002147]/40 group-hover:text-[#FF9933] transition-colors" />
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* App Version */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-[#002147]">SAI Talent Scout</h4>
                <p className="text-sm text-[#002147]/70">Version 2.1.0</p>
                <p className="text-xs text-[#002147]/50">
                  Powered by Sports Authority of India
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full h-14 border-2 border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white font-semibold"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </motion.div>
      </div>
    </div>
  );
}