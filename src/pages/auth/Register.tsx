import React from 'react'
import { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { AlertCircle, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Input } from '../../components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../components/ui/dialog';
import { AlertDialogHeader } from '../../components/ui/alert-dialog';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

     const [formData, setFormData] = useState({
        country: '',
        email: '',
        phoneNumber: '',
        countryCode: '',
      });
    
      const [showOtpDialog, setShowOtpDialog] = useState(false);
      const [otp, setOtp] = useState('');
      const [countdown, setCountdown] = useState(180); // 3 minutes
      const [isVerifying, setIsVerifying] = useState(false);
      const [verificationStatus, setVerificationStatus] = useState<'idle' | 'success' | 'error'>('idle');
    
      const countries = [
        { name: 'United States', code: '+1' },
        { name: 'United Kingdom', code: '+44' },
        { name: 'Canada', code: '+1' },
        { name: 'Nigeria', code: '+234' },
        { name: 'Ghana', code: '+233' },
        { name: 'Kenya', code: '+254' },
        { name: 'South Africa', code: '+27' },
      ];
    
      useEffect(() => {
          console.log("Loading...")
      }, [])
      
    
      useEffect(() => {
        if (showOtpDialog && countdown > 0) {
          const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
          }, 1000);
          return () => clearInterval(timer);
        }
      }, [showOtpDialog, countdown]);
    
      // Auto-verify when OTP is 6 digits
      useEffect(() => {
        if (otp.length === 6 && verificationStatus === 'idle') {
          handleVerifyOtp();
        }
      }, [otp]);
    
      const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        
        // Auto-set country code when country is selected
        if (field === 'country') {
          const country = countries.find(c => c.name === value);
          if (country) {
            setFormData(prev => ({ ...prev, countryCode: country.code }));
          }
        }
      };
    
      const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setShowOtpDialog(true);
        setCountdown(180);
      };
    
      const handleVerifyOtp = async () => {
        setIsVerifying(true);
        setVerificationStatus('idle');
    
        // Simulate OTP verification
        await new Promise(resolve => setTimeout(resolve, 1500));
    
        // For demo: accept "123456" as valid OTP
        if (otp === '123456') {
          setVerificationStatus('success');
          setTimeout(() => {
            // onComplete();
            navigate("/diaspora")
            console.log("Welcome")
          }, 1500);
        } else {
          setVerificationStatus('error');
          setIsVerifying(false);
        }
      };
    
      const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
      };
    
      const onBack=()=>{
        navigate('/')
      }
  return (
<div className="min-h-screen ">
      <div className="max-w-md mx-auto">
        {/* Back Button */}
        <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
          <ArrowLeft className="mr-2 size-4" />
          Back to Home
        </Button>

        {/* Registration Card */}
        <Card className="p-8 border-[#c8102e]/20">
          <div className="text-center mb-8">
            <div className="size-16 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="size-8 text-[#c8102e]" />
            </div>
            <h1 className="text-slate-900 mb-2">Create Your Account</h1>
            <p className="text-slate-600">Register for UBA Diaspora Banking</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="country">Country of Residence *</Label>
              <Select value={formData.country} onValueChange={(value) => updateField('country', value)}>
                <SelectTrigger id="country">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.name} value={country.name}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <div className="flex gap-2">
                <Input
                  value={formData.countryCode}
                  disabled
                  className="w-20 bg-slate-50"
                />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="8012345678"
                  value={formData.phoneNumber}
                  onChange={(e) => updateField('phoneNumber', e.target.value.replace(/\D/g, ''))}
                  className="flex-1"
                  required
                />
              </div>
              <p className="text-xs text-slate-600">Enter your phone number without country code</p>
            </div>

            <Button 
              type="submit"
              className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
              size="lg"
              disabled={!formData.country || !formData.email || !formData.phoneNumber}
            >
              Register
            </Button>
          </form>
        </Card>

        {/* OTP Verification Dialog */}
        <Dialog open={showOtpDialog} onOpenChange={setShowOtpDialog}>
          <DialogContent className="sm:max-w-md">
            <AlertDialogHeader>
              <DialogTitle className="text-center">Verify Your Account</DialogTitle>
              <DialogDescription className="text-center">
                An OTP has been sent to your phone number and email
              </DialogDescription>
            </AlertDialogHeader>

            <div className="space-y-6 py-4">
              {verificationStatus === 'idle' && !isVerifying && (
                <>
                  <Alert className="border-blue-200 bg-blue-50">
                    <AlertCircle className="size-4 text-blue-600" />
                    <AlertDescription className="text-blue-900">
                      Please check your phone ({formData.countryCode} {formData.phoneNumber}) and email ({formData.email}) for the verification code
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-2">
                    <Label htmlFor="otp" className="text-center block">Enter OTP</Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="text-center tracking-widest text-2xl"
                      maxLength={6}
                      autoFocus
                    />
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
                      <div className={`size-2 rounded-full ${countdown > 60 ? 'bg-green-500' : countdown > 30 ? 'bg-orange-500' : 'bg-red-500'} animate-pulse`} />
                      <span className="text-sm text-slate-700">Time remaining: {formatTime(countdown)}</span>
                    </div>
                  </div>

                  {countdown === 0 && (
                    <Button 
                      variant="outline" 
                      className="w-full border-[#c8102e] text-[#c8102e] hover:bg-[#c8102e]/10"
                      onClick={() => setCountdown(180)}
                    >
                      Resend OTP
                    </Button>
                  )}

                  <p className="text-xs text-center text-slate-600">
                    For demo purposes, use OTP: <span className="font-mono bg-slate-100 px-2 py-1 rounded">123456</span>
                  </p>
                </>
              )}

              {isVerifying && (
                <div className="text-center py-8">
                  <Loader2 className="size-12 text-[#c8102e] animate-spin mx-auto mb-4" />
                  <p className="text-slate-600">Verifying OTP...</p>
                </div>
              )}

              {verificationStatus === 'success' && (
                <div className="text-center py-8">
                  <div className="size-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in">
                    <CheckCircle2 className="size-8 text-green-600" />
                  </div>
                  <h3 className="text-slate-900 mb-2">OTP Validated Successfully!</h3>
                  <p className="text-slate-600 text-sm">Redirecting to your account...</p>
                </div>
              )}

              {verificationStatus === 'error' && (
                <>
                  <Alert variant="destructive">
                    <AlertCircle className="size-4" />
                    <AlertDescription>
                      Invalid OTP. Please check and try again.
                    </AlertDescription>
                  </Alert>
                  <Button 
                    className="w-full bg-[#c8102e] hover:bg-[#a00d25]"
                    onClick={() => {
                      setVerificationStatus('idle');
                      setOtp('');
                    }}
                  >
                    Try Again
                  </Button>
                </>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default Register