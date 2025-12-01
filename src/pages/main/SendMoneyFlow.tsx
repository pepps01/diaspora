import { useState } from 'react';
import { ArrowLeft, Send, Building2, Clock, Shield, CreditCard, CheckCircle2, Loader2, AlertCircle, Lock, Bell, LogOut, User, Menu } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';

import { useNavigate } from "react-router-dom";
// import toast, { Toaster } from 'react-hot-toast';
//   import { ToastContainer, toast } from 'react-toastify';
import toast, { Toaster } from 'react-hot-toast';

interface SendMoneyFlowProps {
  onBack: () => void;
}

// update the NGN
// view History 
// redirection to the dashboard /history

type Step = 'details' | 'card-payment' | 'processing' | 'summary';

// export function SendMoneyFlowP({ onBack }: SendMoneyFlowProps) {
export function SendMoneyFlow() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const [isFocused, setIsFocused] = useState(false);

  const [currentStep, setCurrentStep] = useState<Step>('details');
  const [showPinDialog, setShowPinDialog] = useState(false);
  const [transactionPin, setTransactionPin] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const [transferData, setTransferData] = useState({
    accountNumber: '',
    accountName: '',
    amount: '',
    purpose: '',
    beneficiaryCurrency: '',
  });

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: '',
  });

  const [transactionSummary, setTransactionSummary] = useState({
    transactionAmount: 0,
    transactionFee: 0,
    totalCost: 0,
    reference: '',
  });

  const [isValidatingAccount, setIsValidatingAccount] = useState(false);
  const [accountValidated, setAccountValidated] = useState(false);

  const onSignOut=()=>{
    navigate('/login')
    console.log("Sign out")
  }
  const updateTransferField = (field: string, value: string) => {
    setTransferData(prev => ({ ...prev, [field]: value }));
    
    // Auto-validate account when 10 digits are entered
    if (field === 'accountNumber' && value.length === 10) {
      validateAccount(value);
    } else if (field === 'accountNumber' && value.length < 10) {
      setAccountValidated(false);
      setTransferData(prev => ({ ...prev, accountName: '', beneficiaryCurrency: '' }));
    }
  };

  const validateAccount = async (accountNumber: string) => {
    setIsValidatingAccount(true);
    
    // Simulate account lookup API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Mock account validation response
    setTransferData(prev => ({
      ...prev,
      accountName: 'John Doe Business Account',
      beneficiaryCurrency: 'NGN' // Could be NGN, USD, GBP, etc.
    }));
    
    setAccountValidated(true);
    setIsValidatingAccount(false);
  };

  const updateCardField = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = async () => {
    // Simulate account name lookup
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setTransferData(prev => ({
      ...prev,
      accountName: 'Sunny Pepple '
    }));
    
    setIsProcessing(false);
    setCurrentStep('card-payment');
  };

  const handleCardSubmit = async () => {
    setIsProcessing(true);
    setCurrentStep('processing');
    
    // Simulate card processing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Calculate fees and total
    const amount = parseFloat(transferData.amount);
    const fee = amount * 0.015; // 1.5% fee (3% with 50% discount)
    const total = amount + fee;
    
    setTransactionSummary({
      transactionAmount: amount,
      transactionFee: fee,
      totalCost: total,
      reference: `TXN${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    });
    
    setIsProcessing(false);
    setCurrentStep('summary');
  };

  const handleAuthorizePayment = () => {
    setShowPinDialog(true);
  };

  const onBack=()=>{
    navigate("/diaspora")
  }

  const handlePinSubmit = async () => {
    if (transactionPin.length !== 4) return;
    
    setIsProcessing(true);
    
    // Simulate PIN verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // For demo: any 4-digit PIN works
    setIsProcessing(false);
    setShowPinDialog(false);
    setPaymentSuccess(true)
    toast.success("Payment Successful!",{
    duration: 3000,
        position: 'bottom-right',
        style: {
            "background":"green",
            "color":"#FFF"
        },
        className: '',
        icon: '👏',
        iconTheme: {
            primary: '#000',
            secondary: '#fff',
        },
        ariaProps: {
            role: 'status',
            'aria-live': 'polite',
        },
        toasterId: 'default',
        });

    setTimeout(()=>{
        console.log("payment going")
        onBack();
    }, 4000)
    // Show success and redirect
    // alert('Payment Authorized Successfully! Transaction completed.');
  };

   const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateTransferField('amount', e.target.value);
  };


//   const goToStep = (step: string) => {
//     const allowedSteps = ['details', 'card-payment', 'processing', 'summary'];
//     const currentIndex = allowedSteps.indexOf(currentStep);
//     const targetIndex = allowedSteps.indexOf(step);

//     // prevent jumping ahead unless previous steps are completed
//     if (targetIndex <= currentIndex) {
//       setCurrentStep(step);
//     }
// };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-[#c8102e]/5 p-8">
   

      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
          <ArrowLeft className="mr-2 size-4" />
          Back to Dashboard
        </Button>

        {/* Progress Indicator */}
        <div className="mb-4">
          <div className="flex items-center justify-center ">
            {['details', 'card-payment', 'processing', 'summary'].map((step: string, index: any) => {
              const stepLabels = ['Transfer Details', 'Card Payment', 'Processing', 'Summary'];
              const currentIndex = ['details', 'card-payment', 'processing', 'summary'].indexOf(currentStep);
              const isCompleted = index < currentIndex;
              const isCurrent = step === currentStep;
              

              const handleStepClick = () => {
                if (isCompleted) {
                  setCurrentStep(step); // Assuming setCurrentStep is available in the component scope
                }
              };

              return (
                <div 
                    key={step} 
                    className={`flex items-center ${isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                    onClick={handleStepClick}
                  >
                  <div className="flex flex-col items-center min-w-[120px]">
                    <div className={`size-10 rounded-full flex items-center justify-center transition-all ${
                      isCompleted ? 'bg-green-500 text-white' :
                      isCurrent ? 'bg-[#c8102e] text-white' :
                      'bg-slate-200 text-slate-400'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="size-5" /> : <span>{index + 1}</span>}
                    </div>
                    <p className={`text-xs mt-2 text-center ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                      {stepLabels[index]}
                    </p>
                  </div>
                  {index < 3 && (
                    <div className={`h-0.5 w-12 -mt-6 ${isCompleted ? 'bg-green-500' : 'bg-slate-200'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

            {/* Payment Successful */}
            {paymentSuccess && (
                <>
                    <Alert className="mb-6 border-green-200 bg-green-50">
                    <CheckCircle2 className="size-4 text-green-600" />
                    <AlertDescription>
                        <div className="text-green-900">
                        <strong>Payment Succesful</strong>
                        <p className="text-sm mt-1">
                            Payment process successfully
                        </p>
                        </div>
                    </AlertDescription>
                    </Alert>
                </>
            )}
         {/* <ToastContainer /> */}
      <Toaster />


        {/* Step 1: Transfer Details */}
        {currentStep === 'details' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-8 border-[#c8102e]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center">
                  <Send className="size-6 text-[#c8102e]" />
                </div>
                <div>
                  <h1 className="text-slate-900">Send Money</h1>
                  <p className="text-slate-600 text-sm">Transfer funds to UBA accounts</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Recipient UBA Account Number *</Label>
                  <Input
                    id="accountNumber"
                    placeholder="Enter 10-digit account number"
                    value={transferData.accountNumber}
                    onChange={(e:any) => updateTransferField('accountNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                    maxLength={10}
                  />
                  
                  {/* Validation States */}
                  {isValidatingAccount && (
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <Loader2 className="size-4 animate-spin" />
                      <span>Validating account...</span>
                    </div>
                  )}
                  
                  {accountValidated && transferData.accountName && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle2 className="size-4 text-green-600" />
                      <AlertDescription>
                        <div className="text-green-900">
                          <p className="text-sm">
                            <strong>Account Name:</strong> {transferData.accountName}
                          </p>
                          <p className="text-sm mt-1">
                            <strong>Currency:</strong> {transferData.beneficiaryCurrency}
                          </p>
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount *</Label>
                  <div className="relative">
                    {isFocused && !transferData.amount && (
                        <span className={`absolute left-2 top-1/2 -translate-y-1/2 text-slate-500 text-sm ${isEditing ? 'hidden' : ''}`}>
                          {transferData.beneficiaryCurrency || '₦'}
                        </span>
                      )}
                   
                    <Input
                      id="amount"
                      type="number"
                      placeholder={`${transferData.beneficiaryCurrency == "NGN"?"       0.00":"  0.00"}`}
                      value={transferData.amount}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      onChange={handleAmountChange}
                      className={`${transferData.beneficiaryCurrency == "NGN"}?"pl-16":"pl-10"`}
                    />
                  </div>
                  {transferData.beneficiaryCurrency && (
                    <p className="text-xs text-slate-600">
                      Currency: {transferData.beneficiaryCurrency}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose of Transfer *</Label>
                  <Input
                    id="purpose"
                    placeholder="e.g., Family support"
                    value={transferData.purpose}
                    onChange={(e:any) => updateTransferField('purpose', e.target.value)}
                  />
                </div>

                <Button 
                  className="w-full bg-[#c8102e] hover:bg-[#a00d25]" 
                  size="lg"
                  onClick={handleContinue}
                  disabled={!accountValidated || !transferData.amount || !transferData.purpose || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Validating...
                    </>
                  ) : (
                    'Continue'
                  )}
                </Button>
              </div>
            </Card>

            <div className="space-y-6">
              <Card className="p-6 border-[#c8102e]/20">
                <h3 className="text-slate-900 mb-4">Transfer Benefits</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Clock className="size-5 text-[#c8102e] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Instant Transfer</p>
                      <p className="text-xs text-slate-600">Funds arrive in seconds</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="size-5 text-[#c8102e] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Secure</p>
                      <p className="text-xs text-slate-600">Bank-level encryption</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="size-5 text-[#c8102e] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-900">Low Fees</p>
                      <p className="text-xs text-slate-600">Competitive rates</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-green-200 bg-green-50">
                <p className="text-sm text-green-900">
                  <strong>Account Holders:</strong> Enjoy 50% discount on transfer fees!
                </p>
              </Card>
            </div>
          </div>
        )}

        {/* Step 2: Card Payment */}
        {currentStep === 'card-payment' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-8 border-[#c8102e]/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center">
                  <CreditCard className="size-6 text-[#c8102e]" />
                </div>
                <div>
                  <h2 className="text-slate-900">Card Payment</h2>
                  <p className="text-slate-600 text-sm">Enter your card details to complete the transfer</p>
                </div>
              </div>

              <Alert className="mb-6 border-green-200 bg-green-50">
                <CheckCircle2 className="size-4 text-green-600" />
                <AlertDescription>
                  <div className="text-green-900">
                    <strong>Account Validated</strong>
                    <p className="text-sm mt-1">
                      Recipient: {transferData.accountName} ({transferData.accountNumber})
                    </p>
                  </div>
                </AlertDescription>
              </Alert> 

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number *</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.cardNumber}
                    onChange={(e:any) => {
                      const value = e.target.value.replace(/\s/g, '').replace(/\D/g, '').slice(0, 16);
                      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                      updateCardField('cardNumber', formatted);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardHolderName">Card Holder Name *</Label>
                  <Input
                    id="cardHolderName"
                    placeholder="Name on card"
                    value={cardDetails.cardHolderName}
                    onChange={(e:any) => updateCardField('cardHolderName', e.target.value.toUpperCase())}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date *</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={cardDetails.expiryDate}
                      onChange={(e:any) => {
                        let value = e.target.value.replace(/\D/g, '');
                        if (value.length >= 2) {
                          value = value.slice(0, 2) + '/' + value.slice(2, 4);
                        }
                        updateCardField('expiryDate', value);
                      }}
                      maxLength={5}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV *</Label>
                    <Input
                      id="cvv"
                      type="password"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e:any) => updateCardField('cvv', e.target.value.replace(/\D/g, '').slice(0, 3))}
                      maxLength={3}
                    />
                  </div>
                </div>

                <Alert className="border-blue-200 bg-blue-50">
                  <Shield className="size-4 text-blue-600" />
                  <AlertDescription>
                    Your card information is encrypted and secure. We do not store your card details.
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentStep('details')}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button 
                    className="flex-1 bg-[#c8102e] hover:bg-[#a00d25]"
                    onClick={handleCardSubmit}
                    disabled={!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardHolderName}
                  >
                    Process Payment
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-[#c8102e]/20">
              <h3 className="text-slate-900 mb-4">Payment Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Transfer Amount</span>
                  <span className="text-slate-900">₦{parseFloat(transferData.amount || '0').toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Transaction Fee (1.5%)</span>
                  <span className="text-slate-900">₦{(parseFloat(transferData.amount || '0') * 0.015).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between">
                    <span className="text-slate-900">Total Cost</span>
                    <span className="text-lg text-[#c8102e]">
                      ₦{(parseFloat(transferData.amount || '0') * 1.015).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-slate-600">
                  <CheckCircle2 className="size-3 inline text-green-600 mr-1" />
                  50% discount applied
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* Step 3: Processing */}
        {currentStep === 'processing' && (
          <Card className="p-12 text-center border-[#c8102e]/20">
            <div className="size-20 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Loader2 className="size-10 text-[#c8102e] animate-spin" />
            </div>
            <h2 className="text-slate-900 mb-2">Processing Payment</h2>
            <p className="text-slate-600">Please wait while we process your card payment...</p>
            
            <div className="mt-8 max-w-md mx-auto space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm text-slate-700">Validating card details</span>
                <CheckCircle2 className="size-4 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-3 bg-[#c8102e]/10 rounded-lg">
                <span className="text-sm text-slate-700">Processing payment</span>
                <Loader2 className="size-4 text-[#c8102e] animate-spin" />
              </div>
            </div>
          </Card>
        )}

        {/* Step 4: Transaction Summary */}
        {currentStep === 'summary' && (
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 border-[#c8102e]/20">
              <div className="text-center mb-1">
                <div className="size-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="size-8 text-green-600" />
                </div>
                <h2 className="text-slate-900 mb-2">Card Charged Successfully</h2>
                <p className="text-slate-600">Review your transaction details below</p>
              </div>

              <div className="space-y-4">
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle2 className="size-4 text-green-600" />
                  <AlertDescription className="text-green-900">
                    Your card has been successfully charged. Review the details and authorize the payment to complete the transfer.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <div className="px-4 py-2 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Transaction Reference</p>
                    <p className="text-slate-900 font-mono">{transactionSummary.reference}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="px-4 py-2 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Beneficiary Name</p>
                      <p className="text-slate-900">{transferData.accountName}</p>
                    </div>
                    <div className="px-4 py-2 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-600 mb-1">Account Number</p>
                      <p className="text-slate-900 font-mono">{transferData.accountNumber}</p>
                    </div>
                  </div>

                  <div className="px-4 py-2 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 mb-1">Purpose of Transfer</p>
                    <p className="text-slate-900">{transferData.purpose}</p>
                  </div>

                  <Card className="px-6 py-4  bg-white border-[#c8102e]/20">
                    <h3 className="text-slate-900 mb-4">Transaction Cost Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Transfer Amount</span>
                        <span className="text-slate-900">₦{transactionSummary.transactionAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Transaction Fee (1.5%)</span>
                        <span className="text-slate-900">₦{transactionSummary.transactionFee.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                      </div>
                      <div className="flex justify-between text-xs text-green-600">
                        <span>Discount Applied (50%)</span>
                        <span>-₦{transactionSummary.transactionFee.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                      </div>
                      <div className="pt-3 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-900">Total Amount Charged</span>
                          <span className="text-2xl text-[#c8102e]">
                            ₦{transactionSummary.totalCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                <Button 
                  className="w-full bg-[#c8102e] hover:bg-[#a00d25]" 
                  size="lg"
                  onClick={handleAuthorizePayment}
                >
                  <Lock className="mr-2 size-4" />
                  Authorize Payment
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Transaction PIN Dialog */}
        <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center">Enter Transaction PIN</DialogTitle>
              <DialogDescription className="text-center">
                Please enter your 4-digit transaction PIN to authorize this payment
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <Alert className="border-[#c8102e]/20 bg-[#c8102e]/5">
                <Lock className="size-4 text-[#c8102e]" />
                <AlertDescription>
                  <div className="text-slate-900">
                    <strong>Amount to Transfer:</strong> ₦{transactionSummary.transactionAmount.toLocaleString()}
                  </div>
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="pin" className="text-center block">Transaction PIN</Label>
                <Input
                  id="pin"
                  type="password"
                  placeholder="••••"
                  value={transactionPin}
                  onChange={(e:any) => setTransactionPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className="text-center tracking-widest text-2xl"
                  maxLength={4}
                  autoFocus
                />
                <p className="text-xs text-center text-slate-600">
                  Enter your 4-digit PIN to complete the transaction
                </p>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setShowPinDialog(false);
                    setTransactionPin('');
                  }}
                  className="flex-1"
                  disabled={isProcessing}
                >
                  Cancel
                </Button>
                <Button 
                  className="flex-1 bg-[#c8102e] hover:bg-[#a00d25]"
                  onClick={handlePinSubmit}
                  disabled={transactionPin.length !== 4 || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Confirm Payment'
                  )}
                </Button>
              </div>

              <p className="text-xs text-center text-slate-600">
                For demo: use any 4-digit PIN
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}