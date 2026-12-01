import React, {useCallback, useState} from "react";
import ResumePortfolio from "./ResumePortfolio";
import WelcomeScreen from "./WelcomeScreen";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const dismissWelcome = useCallback(() => setShowWelcome(false), []);
  return (
    <div>
      {showWelcome && <WelcomeScreen onComplete={dismissWelcome} />}
      <div
        hidden={showWelcome}
        className={showWelcome ? undefined : "portfolio-entrance"}
      >
        <ResumePortfolio />
      </div>
    </div>
  );
}

export default App;
