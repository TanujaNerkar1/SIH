import { useState } from "react";
import { OnboardingPage } from "./components/OnboardingPage";
import { AthleteDashboard } from "./components/AthleteDashboard";
import { AthleteProfilePage } from "./components/AthleteProfilePage";
import { SettingsPage } from "./components/SettingsPage";
import { TestSelection } from "./components/TestSelection";
import { TestInstructions } from "./components/TestInstructions";
import { VideoRecording } from "./components/VideoRecording";
import { ResultsPage } from "./components/ResultsPage";
import { OfficialDashboard } from "./components/OfficialDashboard";
import { AthleteProfile } from "./components/AthleteProfile";
import { Button } from "./components/ui/button";

type Screen = 
  | "onboarding"
  | "athlete-dashboard" 
  | "athlete-profile-page"
  | "settings"
  | "test-selection"
  | "test-instructions"
  | "video-recording"
  | "results"
  | "official-login"
  | "official-dashboard"
  | "athlete-profile";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("onboarding");
  const [selectedTest, setSelectedTest] = useState<string>("");
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>("");
  const [isOfficialMode, setIsOfficialMode] = useState(false);
  const [athleteName] = useState("Rahul Kumar");

  // Navigation functions
  const goToOnboarding = () => setCurrentScreen("onboarding");
  const goToAthleteDashboard = () => setCurrentScreen("athlete-dashboard");
  const goToAthleteProfilePage = () => setCurrentScreen("athlete-profile-page");
  const goToSettings = () => setCurrentScreen("settings");
  const goToTestSelection = () => {
    console.log("Navigating to test selection..."); // Debug log
    setCurrentScreen("test-selection");
  };
  const goToTestInstructions = (testType: string) => {
    setSelectedTest(testType);
    setCurrentScreen("test-instructions");
  };
  const goToVideoRecording = () => setCurrentScreen("video-recording");
  const goToResults = () => setCurrentScreen("results");
  const goToOfficialLogin = () => setCurrentScreen("official-login");
  const goToOfficialDashboard = () => setCurrentScreen("official-dashboard");
  const goToAthleteProfile = (athleteId: string) => {
    setSelectedAthleteId(athleteId);
    setCurrentScreen("athlete-profile");
  };

  // App mode toggle
  const toggleMode = () => {
    setIsOfficialMode(!isOfficialMode);
    if (!isOfficialMode) {
      setCurrentScreen("official-login");
    } else {
      setCurrentScreen("onboarding");
    }
  };

  // Handle authentication for officials
  const handleOfficialLogin = () => {
    setCurrentScreen("official-dashboard");
  };

  // Handle test result actions
  const handleSubmitResult = () => {
    alert("Result submitted to SAI successfully!");
    goToAthleteDashboard();
  };

  const handleApproveResult = (resultId: string) => {
    alert(`Result ${resultId} approved!`);
  };

  const handleRejectResult = (resultId: string) => {
    alert(`Result ${resultId} rejected!`);
  };

  return (
    <div className="w-full h-screen relative">
      {/* Mode Toggle - Fixed at top right */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={toggleMode}
          variant="outline"
          className={`${
            isOfficialMode 
              ? "bg-[#002147] text-white border-white hover:bg-[#002147]/90" 
              : "bg-white text-[#002147] border-[#002147] hover:bg-[#002147] hover:text-white"
          }`}
        >
          {isOfficialMode ? "Switch to Athlete View" : "Switch to Official View"}
        </Button>
      </div>

      {/* Screen Routing */}
      {currentScreen === "onboarding" && (
        <OnboardingPage
          onSignUp={goToAthleteDashboard}
          onLogin={goToAthleteDashboard}
          onSkip={goToAthleteDashboard}
        />
      )}

      {currentScreen === "athlete-dashboard" && (
        <AthleteDashboard
          onStartTest={goToTestSelection}
          onProfile={goToAthleteProfilePage}
          onSettings={goToSettings}
          athleteName={athleteName}
        />
      )}

      {currentScreen === "athlete-profile-page" && (
        <AthleteProfilePage
          onBack={goToAthleteDashboard}
          onSettings={goToSettings}
          athleteName={athleteName}
        />
      )}

      {currentScreen === "settings" && (
        <SettingsPage
          onBack={goToAthleteDashboard}
          onLogout={goToOnboarding}
        />
      )}

      {currentScreen === "test-selection" && (
        <TestSelection
          onBack={goToAthleteDashboard}
          onSelectTest={goToTestInstructions}
        />
      )}

      {currentScreen === "test-instructions" && (
        <TestInstructions
          testType={selectedTest}
          onBack={goToTestSelection}
          onStartRecording={goToVideoRecording}
        />
      )}

      {currentScreen === "video-recording" && (
        <VideoRecording
          testType={selectedTest}
          onComplete={goToResults}
          onCancel={goToTestSelection}
        />
      )}

      {currentScreen === "results" && (
        <ResultsPage
          testType={selectedTest}
          onSubmit={handleSubmitResult}
          onRerecord={goToVideoRecording}
          onHome={goToAthleteDashboard}
        />
      )}

      {currentScreen === "official-login" && (
        <div className="min-h-screen bg-[#002147] flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-lg p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-[#FF9933] rounded-full flex items-center justify-center mb-6">
                <span className="text-2xl">🏛️</span>
              </div>
              <h1 className="text-2xl font-bold text-[#002147] mb-2">SAI Official Portal</h1>
              <p className="text-[#002147]/70 mb-6">Secure access for authorized personnel</p>
              
              <div className="space-y-4 mb-6">
                <input 
                  type="text" 
                  placeholder="Official ID" 
                  className="w-full p-3 border border-[#002147]/20 rounded-lg"
                />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className="w-full p-3 border border-[#002147]/20 rounded-lg"
                />
              </div>
              
              <Button
                onClick={handleOfficialLogin}
                className="w-full bg-[#FFD700] hover:bg-[#FFD700]/90 text-[#002147] font-medium"
              >
                Login as Official
              </Button>
              
              <p className="text-xs text-[#002147]/50 mt-4">
                This portal is restricted to authorized SAI personnel only
              </p>
            </div>
          </div>
        </div>
      )}

      {currentScreen === "official-dashboard" && (
        <OfficialDashboard
          onViewAthlete={goToAthleteProfile}
          onLogout={goToOfficialLogin}
        />
      )}

      {currentScreen === "athlete-profile" && (
        <AthleteProfile
          athleteId={selectedAthleteId}
          onBack={goToOfficialDashboard}
          onApprove={handleApproveResult}
          onReject={handleRejectResult}
        />
      )}
    </div>
  );
}