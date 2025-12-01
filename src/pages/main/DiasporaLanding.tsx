import { useState } from 'react';
import { Building2, CreditCard, UserPlus, Send, LogOut, User, Bell, Menu, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { Button } from '../../components/ui/button';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Card } from '../../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
// import Logo  from "./../../assets/UbaLogo.svg?react"
import Logo from "./../../assets/Uba.png"
import Note from "./../../assets/number.png";

interface DiasporaLandingProps {
  onNavigate: (screen: 'virtual-card' | 'open-account' | 'send-money') => void;
  onSignOut: () => void;
  hasUBAAccount?: boolean;
  onAccountVerified?: () => void;
}

// export function DiasporaLanding({ onNavigate, onSignOut, hasUBAAccount = false, onAccountVerified }: DiasporaLandingProps) {
export function DiasporaLanding() {
  const [activeSection, setActiveSection] = useState<'virtual-card' | 'open-account' | 'send-money'>('virtual-card');
  const [showVerificationDialog, setShowVerificationDialog] = useState(false);
  const [verificationStep, setVerificationStep] = useState<'account' | 'code' | 'success'>('account');
  const [accountNumber, setAccountNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [hasUBAAccount, sethasUBAAccount] = useState(false)

    const navigate = useNavigate();
  
  const handleAccountSubmit = async () => {
    if (accountNumber.length !== 10) return;
    
    setIsProcessing(true);
    
    // Simulate account lookup and SMS sending
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock phone number from account
    setPhoneNumber('080****3456');
    
    setIsProcessing(false);
    setVerificationStep('code');
  };

  const handleCodeSubmit = async () => {
    if (verificationCode.length !== 6) return;
    
    setIsProcessing(true);
    
    // Simulate code verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsProcessing(false);
    setVerificationStep('success');
    
    // Auto-close and mark account as verified after 2 seconds
    setTimeout(() => {
      setShowVerificationDialog(false);
      // if (onAccountVerified) {
      //   onAccountVerified();
      // }
      // Reset dialog state
      setVerificationStep('account');
      setAccountNumber('');
      setVerificationCode('');
    }, 2000);
  };

  const resetDialog = () => {
    setShowVerificationDialog(false);
    setVerificationStep('account');
    setAccountNumber('');
    setVerificationCode('');
    setPhoneNumber('');
  };

  const onSignOut =()=>{
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-[#c8102e]/5">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="size-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="size-16  rounded-lg flex items-center justify-center">
                  {/* <Building2 className="size-6 text-white" /> */}
                  {/* <img src={Logo} alt="logo"/> */}
                  {/* <Logo className="w-10 h-10 text-red-500" />
                   */}
                  <img src={Logo} alt="Logo" className="w-32 h-auto" />
                </div>
                <div>
                  <h2 className="text-[#c8102e]">Self Service Portal</h2>
                  {/* <p className="text-slate-600 text-xs">Welcome back</p> */}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={()=> navigate("/transaction-history")} className='relative cursor-pointer'>
                <Bell className="size-5" />
                      <div className="size-4  rounded-lg flex items-center justify-center absolute right-0 bottom-0">
                        <img src={Note} alt="Logo" className="w-3 h-auto" />
                      </div>
              </Button>
              <Avatar>
                <AvatarFallback className="bg-[#c8102e] text-white">
                  <User className="size-4" />
                </AvatarFallback>
              </Avatar>
              <Button 
                variant="ghost" 
                onClick={onSignOut} 
                className="hidden sm:flex text-slate-600 hover:text-[#c8102e]"
              >
                <LogOut className="mr-2 size-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {/* Promotional Banner - Only show if user doesn't have UBA account */}
        {!hasUBAAccount && (
          <Alert className="mb-8 border-[#c8102e] bg-gradient-to-r from-[#c8102e]/10 to-orange-500/10 border-2 flex justify-center">
            <div className="flex flex-col items-center justify-center gap-4 py-3">
              <div className="flex items-center gap-3">
                {/* <div className="size-12 bg-[#c8102e] rounded-full flex items-center justify-center animate-pulse">
                  <Building2 className="size-6 text-white" />
                </div> */}
                <AlertDescription className="text-lg text-center">
                  <span className="text-[#c8102e]">OPEN ACCOUNT TO ENJOY OVER 50% DISCOUNT ON ALL TRANSACTION RATES!</span>
                </AlertDescription>
              </div>
              <Button 
                variant="outline" 
                className="border-[#c8102e] text-[#c8102e] hover:bg-[#c8102e] hover:text-white"
                onClick={() => setShowVerificationDialog(true)}
              >
                I already have a UBA account
              </Button>
            </div>
          </Alert>
        )}

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Virtual Card Request */}
          <Card
            className={`p-8 cursor-pointer transition-all hover:shadow-xl border-2 ${
              activeSection === 'virtual-card' 
                ? 'border-[#c8102e] bg-[#c8102e]/5 shadow-lg' 
                : 'border-slate-200 hover:border-[#c8102e]/50'
            }`}
            onClick={() => {
              setActiveSection('virtual-card');
              navigate('virtual-card');
            }}
          >
            <div className="text-center space-y-4">
              <div className={`size-20 rounded-full flex items-center justify-center mx-auto ${
                activeSection === 'virtual-card' ? 'bg-[#c8102e]' : 'bg-[#c8102e]/10'
              }`}>
                <CreditCard className={`size-10 ${
                  activeSection === 'virtual-card' ? 'text-white' : 'text-[#c8102e]'
                }`} />
              </div>
              <div>
                <h2 className="text-slate-900 mb-2">Virtual Card Request</h2>
                <p className="text-slate-600 text-sm">
                  Get instant virtual cards for online payments and transactions
                </p>
              </div>
              <Button 
                className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('virtual-card');
                }}
              >
                Request Card
              </Button>
            </div>
          </Card>

          {/* Open Account */}
          <Card 
            className={`p-8 cursor-pointer transition-all hover:shadow-xl border-2 ${
              activeSection === 'open-account' 
                ? 'border-[#c8102e] bg-[#c8102e]/5 shadow-lg' 
                : 'border-slate-200 hover:border-[#c8102e]/50'
            }`}
            onClick={() => {
              setActiveSection('open-account');
              navigate('open-account');
            }}
          >
            <div className="text-center space-y-4">
              <div className={`size-20 rounded-full flex items-center justify-center mx-auto ${
                activeSection === 'open-account' ? 'bg-[#c8102e]' : 'bg-[#c8102e]/10'
              }`}>
                <UserPlus className={`size-10 ${
                  activeSection === 'open-account' ? 'text-white' : 'text-[#c8102e]'
                }`} />
              </div>
              <div>
                <h2 className="text-slate-900 mb-2">Open Account</h2>
                <p className="text-slate-600 text-sm">
                  Open a full UBA account and enjoy exclusive benefits
                </p>
              </div>
              <Button 
                className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('open-account');
                }}
              >
                Open Account
              </Button>
              <div className="pt-2 border-t">
                <p className="text-green-600 text-xs">
                  ✓ Get 50% discount on transactions
                </p>
              </div>
            </div>
          </Card>

          {/* Send Money */}
          <Card 
            className={`p-8 cursor-pointer transition-all hover:shadow-xl border-2 ${
              activeSection === 'send-money' 
                ? 'border-[#c8102e] bg-[#c8102e]/5 shadow-lg' 
                : 'border-slate-200 hover:border-[#c8102e]/50'
            }`}
            onClick={() => {
              setActiveSection('send-money');
              navigate('/send-money');
            }}
          >
            <div className="text-center space-y-4">
              <div className={`size-20 rounded-full flex items-center justify-center mx-auto ${
                activeSection === 'send-money' ? 'bg-[#c8102e]' : 'bg-[#c8102e]/10'
              }`}>
                <Send className={`size-10 ${
                  activeSection === 'send-money' ? 'text-white' : 'text-[#c8102e]'
                }`} />
              </div>
              <div>
                <h2 className="text-slate-900 mb-2">Send Money</h2>
                <p className="text-slate-600 text-sm">
                  Transfer funds to UBA accounts across Africa instantly
                </p>
              </div>
              <Button 
                className="w-full bg-[#c8102e] hover:bg-[#a00d25] text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/send-money', {replace:true});
                }}
              >
                Send Money
              </Button>
            </div>
          </Card>
        </div>

        {/* Benefits Section */}
        <Card className="p-8 bg-gradient-to-r from-white to-[#c8102e]/5 border-[#c8102e]/20">
          <h2 className="text-slate-900 mb-6 text-center">Why Choose UBA Diaspora Banking?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <CreditCard className="size-6 text-[#c8102e]" />
              </div>
              <h3 className="text-slate-900 mb-2">Instant Cards</h3>
              <p className="text-slate-600 text-sm">
                Get virtual cards instantly without visiting a branch
              </p>
            </div>

            <div className="text-center">
              <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Send className="size-6 text-[#c8102e]" />
              </div>
              <h3 className="text-slate-900 mb-2">Fast Transfers</h3>
              <p className="text-slate-600 text-sm">
                Send money home in minutes, not days
              </p>
            </div>

            <div className="text-center">
              <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Building2 className="size-6 text-[#c8102e]" />
              </div>
              <h3 className="text-slate-900 mb-2">Low Rates</h3>
              <p className="text-slate-600 text-sm">
                Competitive rates with 50% discount for account holders
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <Card className="p-6 text-center border-[#c8102e]/20">
            <p className="text-3xl text-[#c8102e] mb-2">₦0</p>
            <p className="text-slate-600 text-sm">Current Balance</p>
          </Card>
          <Card className="p-6 text-center border-[#c8102e]/20">
            <p className="text-3xl text-[#c8102e] mb-2">0</p>
            <p className="text-slate-600 text-sm">Virtual Cards</p>
          </Card>
          <Card className="p-6 text-center border-[#c8102e]/20">
            <p className="text-3xl text-[#c8102e] mb-2">0</p>
            <p className="text-slate-600 text-sm">Transactions</p>
          </Card>
          <Card className={`p-6 text-center ${hasUBAAccount ? 'border-green-200 bg-green-50' : 'border-[#c8102e]/20'}`}>
            <p className={`text-3xl mb-2 ${hasUBAAccount ? 'text-green-600' : 'text-slate-400'}`}>
              {hasUBAAccount ? '50%' : '0%'}
            </p>
            <p className="text-slate-600 text-sm">Discount Applied</p>
            {hasUBAAccount && (
              <p className="text-xs text-green-600 mt-1">✓ Account Verified</p>
            )}
          </Card>
        </div>
      </main>

      {/* Verification Dialog */}
      <Dialog open={showVerificationDialog} onOpenChange={setShowVerificationDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-center text-[#c8102e]">Verify Your UBA Account</DialogTitle>
            <DialogDescription className="text-center">
              Link your existing UBA account to enjoy 50% discount on all transactions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Important Notice */}
            <Alert className="border-[#c8102e] bg-[#c8102e]/5">
              <AlertCircle className="size-5 text-[#c8102e]" />
              <AlertDescription className="text-sm">
                <strong className="text-[#c8102e] block mb-1">IMPORTANT NOTICE:</strong>
                <span className="text-slate-700">
                  A VERIFICATION CODE WILL BE SENT TO THE PHONE NUMBER LINKED TO THE PROVIDED ACCOUNT NUMBER FOR VALIDATION.
                </span>
              </AlertDescription>
            </Alert>

            {verificationStep === 'account' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">UBA Account Number *</Label>
                  <Input 
                    id="accountNumber" 
                    type="text" 
                    placeholder="Enter 10-digit account number" 
                    value={accountNumber} 
                    onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    maxLength={10}
                    className="text-center tracking-wider"
                  />
                  <p className="text-xs text-slate-600 text-center">
                    Enter your 10-digit UBA account number
                  </p>
                </div>

                <Button 
                  className="w-full bg-[#c8102e] hover:bg-[#a00d25]"
                  size="lg"
                  onClick={handleAccountSubmit}
                  disabled={accountNumber.length !== 10 || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Sending Code...
                    </>
                  ) : (
                    'Verify Account'
                  )}
                </Button>
              </div>
            )}

            {verificationStep === 'code' && (
              <div className="space-y-4">
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle2 className="size-4 text-green-600" />
                  <AlertDescription className="text-green-900 text-sm">
                    Verification code sent to <strong>{phoneNumber}</strong>
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <Label htmlFor="verificationCode">Enter Verification Code *</Label>
                  <Input 
                    id="verificationCode" 
                    type="text" 
                    placeholder="Enter 6-digit code" 
                    value={verificationCode} 
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    className="text-center tracking-widest text-2xl"
                    autoFocus
                  />
                  <p className="text-xs text-slate-600 text-center">
                    For demo: use any 6-digit code
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => setVerificationStep('account')}
                    className="flex-1"
                    disabled={isProcessing}
                  >
                    Back
                  </Button>
                  <Button 
                    className="flex-1 bg-[#c8102e] hover:bg-[#a00d25]"
                    onClick={handleCodeSubmit}
                    disabled={verificationCode.length !== 6 || isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Confirm Code'
                    )}
                  </Button>
                </div>
              </div>
            )}

            {verificationStep === 'success' && (
              <div className="text-center py-8 space-y-4">
                <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="size-10 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl text-slate-900 mb-2">Account Successfully Registered!</h3>
                  <p className="text-slate-600">
                    Your UBA account has been verified and linked successfully.
                  </p>
                </div>
                <Alert className="border-green-200 bg-green-50 text-left">
                  <CheckCircle2 className="size-4 text-green-600" />
                  <AlertDescription className="text-green-900">
                    <strong>Congratulations!</strong> You now enjoy 50% discount on all transaction rates.
                  </AlertDescription>
                </Alert>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}