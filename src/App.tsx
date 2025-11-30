import { useEffect, useState } from 'react'
import { Routes, Route } from "react-router-dom";

import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import Register from './pages/auth/Register';
import { SendMoneyFlow } from './pages/main/SendMoneyFlow';
import { DiasporaLanding } from './pages/main/DiasporaLanding';
import { VirtualCardIssuance } from './pages/main/VirtualCardIssuance';
import { VirtualCardRequest } from './pages/main/VirtualCardRequest';
import { Login } from './pages/auth/Login';
import { TransacctionHistory } from './pages/main/TransactionHistory';

type Screen = 'landing' | 'register' | 'signin' | 'diaspora' | 'virtual-card' | 'open-account' | 'send-money';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasUBAAccount, setHasUBAAccount] = useState(false);

  const handleRegisterComplete = () => {
    setIsAuthenticated(true);
    setCurrentScreen('diaspora');
  };

  const handleSignInComplete = () => {
    setIsAuthenticated(true);
    setCurrentScreen('diaspora'); 
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setHasUBAAccount(false);
    setCurrentScreen('landing');
  };

  const handleAccountVerified = () => {
    setHasUBAAccount(true);
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  useEffect(() => {
    console.log("Oke")
  }, [])
  
  return (
    <>
      {/* <div className="min-h-screen">

       {currentScreen === 'landing' && (
        <LandingPage onNavigate={navigateTo} />
      )}
      
      {currentScreen === 'register' && (
        <RegisterFlow
          onComplete={handleRegisterComplete}
          onBack={() => navigateTo('landing')}
        />
      )}
      
      {currentScreen === 'signin' && (
        <SignInFlow
          onComplete={handleSignInComplete}
          onBack={() => navigateTo('landing')}
        />
      )}
      
      {currentScreen === 'diaspora' && (
        <DiasporaLanding
          onNavigate={navigateTo}
          onSignOut={handleSignOut}
          hasUBAAccount={hasUBAAccount}
          onAccountVerified={handleAccountVerified}
        />
      )}
      
      {currentScreen === 'virtual-card' && (
        <VirtualCardRequest
          onBack={() => navigateTo('diaspora')}
        />
      )}
      
      {currentScreen === 'open-account' && (
        <OpenAccountFlow 
          onBack={() => navigateTo('diaspora')}
          onAccountOpened={handleAccountVerified}
        />
      )}
      
      {currentScreen === 'send-money' && (
        <SendMoneyFlow
          onBack={() => navigateTo('diaspora')}
        /> 
      )} 
    </div> */}

    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/diaspora" element={<DiasporaLanding />} />
      <Route path="/send-money" element={<SendMoneyFlow />} />
      <Route path="/transaction-history" element={<TransacctionHistory />} />
      <Route path="/virtual-card-request" element={<VirtualCardRequest />} />
      <Route path="/virtual-card-issuance" element={<VirtualCardIssuance />} />
    </Routes>
    </>
  )
}

export default App
