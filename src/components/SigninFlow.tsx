import { useState } from 'react';
import { ArrowLeft, Lock, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { useNavigate } from "react-router-dom";
interface SignInFlowProps {
  onComplete: () => void;
  onBack: () => void;
}

// export function SignInFlow({ onComplete, onBack }: SignInFlowProps) {
export function SignInFlow() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("dashboard")
    // onComplete();
  };

  const onBack =()=>{
    console.log("back")
  }
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-[#c8102e]/5 p-8">
      <div className="max-w-md mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
          <ArrowLeft className="mr-2 size-4" />
          Back to Home
        </Button>

        <Card className="p-8 border-[#c8102e]/20">
          <div className="text-center mb-8">
            <div className="size-16 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="size-8 text-[#c8102e]" />
            </div>
            <h1 className="text-slate-900 mb-2">Welcome Back</h1>
            <p className="text-slate-600">Sign in to your UBA Diaspora account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Button variant="link" className="h-auto p-0 text-[#c8102e] text-sm">
                  Forgot?
                </Button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button 
              type="submit"
              className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
              size="lg"
            >
              Sign In
            </Button>

            <p className="text-center text-sm text-slate-600">
              Don't have an account?{' '}
              <button 
                type="button"
                onClick={onBack}
                className="text-[#c8102e] hover:underline"
              >
                Register here
              </button>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
}


// import React from 'react'

// function SigninFlow() {
//   return (
//     <div>SigninFlow</div>
//   )
// }

// export default SigninFlow