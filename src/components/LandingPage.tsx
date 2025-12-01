import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useNavigate } from "react-router-dom";
// import Logo from "./../../assets/Uba.png"
import Logo from "./../assets/Uba.png"
import GetStarted from './GetStarted';
import LowCost from './LowCost';

interface LandingPageProps {
  onNavigate: (screen: 'register' | 'signin') => void;
}

// export function LandingPage({ onNavigate }: LandingPageProps) {
export function LandingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('register');

  const handleSignin=()=>{
    navigate("/diaspora")
  }
  return (
    <div className="min-h-screen relative ">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1760917678692-11ab11da5b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbGlnaHRzJTIwbmlnaHQlMjBidXN0bGluZyUyMGNvbW1lcmNpYWx8ZW58MXx8fHwxNzYzNzE0NzIxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="City lights"
          className="w-full h-full object-cover blur-sm"
        />
        <div className="absolute inset-0 bg-white/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-20 rounded-lg flex items-center justify-center">
                {/* <Building2 className="size-7 text-white" /> */}
                  <img src={Logo} alt="Logo" className="w-40 h-auto" />
                
              </div>
              <div>
                <h3 className="text-[#c8102e]">Self service portal</h3>
                {/* <p className="text-slate-600 text-sm">Self service portal</p> */}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-6xl">
            <div className="text-center mb-8">
              <h1 className="text-slate-900 mb-3">Welcome to UBA Diaspora Banking</h1>
              <p className="text-slate-600 text-lg">
                Banking made simple for Africans across the globe
              </p>
            </div>

            <Card className="max-w-md mx-auto border-[#c8102e]/20 shadow-xl">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-slate-100">
                  <TabsTrigger 
                    value="register"
                    className="data-[state=active]:bg-[#c8102e] data-[state=active]:text-white"
                  >
                    REGISTER
                  </TabsTrigger>
                  <TabsTrigger 
                    value="signin"
                    className="data-[state=active]:bg-[#c8102e] data-[state=active]:text-white"
                  >
                    SIGN IN
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="register" className="p-8">
                  <div className="text-center space-y-4">
                    <div className="size-24 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto">
                      {/* <Building2 className="size-8 text-[#c8102e]" /> */}
                       <img src={Logo} alt="Logo" className="w-20 h-auto" />
                      
                    </div>
                    <h2 className="text-slate-900">Create Your Account</h2>
                    <p className="text-slate-600">
                      Join thousands of Africans in the diaspora banking with UBA
                    </p>
                    <Button 
                      className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
                      size="lg"
                      onClick={() => navigate('register')}
                    >
                      Get Started
                    </Button>
                    <p className="text-slate-600 text-sm pt-4">
                      Already have an account?{' '}
                      <button 
                        onClick={() => setActiveTab('signin')}
                        className="text-[#c8102e] hover:underline"
                      >
                        Sign in here
                      </button>
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="signin" className="p-8">
                  <div className="text-center space-y-4">
                    <div className="size-24 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto">
                      {/* <Building2 className="size-8 text-[#c8102e]" /> */}
                       <img src={Logo} alt="Logo" className="w-20 h-auto" />

                    </div>
                    <h2 className="text-slate-900">Welcome Back</h2>
                    <p className="text-slate-600">
                      Sign in to access your UBA diaspora account
                    </p>
                    <Button 
                      className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
                      size="lg"
                      onClick={handleSignin}
                    >
                      Sign In
                    </Button>
                    <p className="text-slate-600 text-sm pt-4">
                      Don't have an account?{' '}
                      <button 
                        onClick={() => setActiveTab('register')}
                        className="text-[#c8102e] hover:underline"
                      >
                        Register here
                      </button>
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>

            {/* Features */}
            <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="p-6 text-center bg-white/90 backdrop-blur border-[#c8102e]/10">
                <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="size-6 text-[#c8102e]" />
                </div>
                <h3 className="text-slate-900 mb-2">Virtual Cards</h3>
                <p className="text-slate-600 text-sm">
                  Instant virtual card issuance for online transactions
                </p>
              </Card>

              <Card className="p-6 text-center bg-white/90 backdrop-blur border-[#c8102e]/10">
                <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="size-6 text-[#c8102e]" />
                </div>
                <h3 className="text-slate-900 mb-2">Easy Transfers</h3>
                <p className="text-slate-600 text-sm">
                  Send money to Africa instantly and securely
                </p>
              </Card>

              <Card className="p-6 text-center bg-white/90 backdrop-blur border-[#c8102e]/10">
                <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Building2 className="size-6 text-[#c8102e]" />
                </div>
                <h3 className="text-slate-900 mb-2">Low Rates</h3>
                <p className="text-slate-600 text-sm">
                  Competitive rates on all transactions
                </p>
              </Card>
            </div>
          </div>
          {/* <LowCost/> */}
          {/* <GetStarted/> */}
        </div>

        {/* Footer */}
        <footer className="p-6 text-center">
          <p className="text-slate-600 text-sm">
            © 2025 United Bank for Africa. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
