import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, DollarSign, CreditCard, Shield, CheckCircle2, AlertCircle, Loader2, User, FileText, Key, Lock, BookOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Alert, AlertDescription } from './ui/alert';

// import { UBAWorkflowDiagram } from './UBAWorkflowDiagram';

interface CardToUBATransferProps {
  onComplete: () => void;
  onCancel: () => void;
}

type Step = 'payment-details' | 'account-validation' | 'card-details' | 'mpgs-processing' | '3ds-verification' | 'payment-authorization' | 'fts-transfer' | 'confirmation';

export function CardToUBATransfer({ onComplete, onCancel }: CardToUBATransferProps) {
  const [currentStep, setCurrentStep] = useState<Step>('payment-details');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showWorkflow, setShowWorkflow] = useState(false);
  
  const [paymentData, setPaymentData] = useState({
    accountNumber: '',
    amount: '',
    depositorName: '',
    purpose: '',
  });

  const [validatedAccount, setValidatedAccount] = useState({
    accountName: '',
    accountType: '',
    isValid: false,
  });

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: '',
  });

  const [transactionData, setTransactionData] = useState({
    referenceNumber: '',
    transactionId: '',
    timestamp: '',
  });

  const updatePaymentField = (field: string, value: string) => {
    setPaymentData(prev => ({ ...prev, [field]: value }));
  };

  const updateCardField = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  const handleAccountValidation = async () => {
    setIsProcessing(true);
    setCurrentStep('account-validation');
    
    // Simulate UBA Account Validation API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setValidatedAccount({
      accountName: 'John Doe Business Account',
      accountType: 'Current Account',
      isValid: true,
    });
    
    setIsProcessing(false);
    setCurrentStep('card-details');
  };

  const handleCardSubmission = async () => {
    setIsProcessing(true);
    setCurrentStep('mpgs-processing');
    
    // Simulate MPGS tokenization
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentStep('3ds-verification');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setCurrentStep('payment-authorization');
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate transaction data
    setTransactionData({
      referenceNumber: `UBA${Date.now()}`,
      transactionId: `TXN${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      timestamp: new Date().toISOString(),
    });
    
    setCurrentStep('fts-transfer');
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setCurrentStep('confirmation');
  };

  const renderWorkflowDiagram = () => {
    const steps = [
      { id: 'payment-details', label: 'Payment Details', icon: FileText, color: 'blue' },
      { id: 'account-validation', label: 'Account Validation', icon: CheckCircle2, color: 'blue' },
      { id: 'card-details', label: 'Card Details', icon: CreditCard, color: 'purple' },
      { id: 'mpgs-processing', label: 'MPGS Processing', icon: Shield, color: 'purple' },
      { id: '3ds-verification', label: '3DS Verification', icon: Lock, color: 'purple' },
      { id: 'payment-authorization', label: 'Authorization', icon: Key, color: 'orange' },
      { id: 'fts-transfer', label: 'FTS Transfer', icon: ArrowRight, color: 'orange' },
      { id: 'confirmation', label: 'Confirmation', icon: CheckCircle2, color: 'green' },
    ];

    const stepOrder = ['payment-details', 'account-validation', 'card-details', 'mpgs-processing', '3ds-verification', 'payment-authorization', 'fts-transfer', 'confirmation'];
    const currentIndex = stepOrder.indexOf(currentStep);

    return (
      <div className="flex items-center gap-2 overflow-x-auto pb-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = index < currentIndex;
          const isCurrent = step.id === currentStep;
          const colorClass = 
            isCompleted ? 'bg-green-500 text-white' :
            isCurrent ? `bg-${step.color}-600 text-white` :
            'bg-slate-200 text-slate-400';
          
          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center min-w-[100px]">
                <div className={`size-10 rounded-full flex items-center justify-center ${colorClass} transition-all`}>
                  {isCompleted ? <CheckCircle2 className="size-5" /> : <Icon className="size-5" />}
                </div>
                <p className={`text-xs mt-2 text-center ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                  {step.label}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`h-0.5 w-8 ${isCompleted ? 'bg-green-500' : 'bg-slate-200'} -mt-6 mx-1`} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onCancel} className="mb-4">
            <ArrowLeft className="mr-2 size-4" />
            Back to Overview
          </Button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-slate-900 mb-2">Card to UBA Account Transfer</h1>
              <p className="text-slate-600">Seamless fund transfer with secure MPGS payment gateway</p>
            </div>
            <Badge variant="outline" className="text-red-600 border-red-300">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/UBA_Group_Logo.svg/240px-UBA_Group_Logo.svg.png" alt="UBA" className="h-4 mr-2" />
              UBA Transfer
            </Badge>
          </div>
        </div>

        {/* Workflow Diagram */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-slate-50 to-blue-50">
          <h3 className="text-slate-900 mb-4">Transaction Workflow</h3>
          {renderWorkflowDiagram()}
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <Card className="lg:col-span-2 p-8">
            {/* Step 1: Payment Details */}
            {currentStep === 'payment-details' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building2 className="size-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-slate-900">Payment Details</h2>
                    <p className="text-slate-600 text-sm">Enter UBA account and payment information</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Beneficiary UBA Account Number *</Label>
                  <Input
                    id="accountNumber"
                    placeholder="Enter 10-digit account number"
                    value={paymentData.accountNumber}
                    onChange={(e) => updatePaymentField('accountNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                    maxLength={10}
                  />
                  <p className="text-slate-600 text-xs">Enter the 10-digit UBA account number</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (NGN) *</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600">₦</span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={paymentData.amount}
                      onChange={(e) => updatePaymentField('amount', e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="depositorName">Depositor Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                    <Input
                      id="depositorName"
                      placeholder="Your full name"
                      value={paymentData.depositorName}
                      onChange={(e) => updatePaymentField('depositorName', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose / Narration *</Label>
                  <Input
                    id="purpose"
                    placeholder="e.g., Payment for services"
                    value={paymentData.purpose}
                    onChange={(e) => updatePaymentField('purpose', e.target.value)}
                  />
                </div>

                <Button 
                  className="w-full" 
                  onClick={handleAccountValidation}
                  disabled={!paymentData.accountNumber || paymentData.accountNumber.length !== 10 || !paymentData.amount || !paymentData.depositorName || !paymentData.purpose}
                >
                  Validate Account & Continue
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            )}

            {/* Step 2: Account Validation */}
            {currentStep === 'account-validation' && (
              <div className="space-y-6 py-12 text-center">
                <div className="size-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Loader2 className="size-10 text-blue-600 animate-spin" />
                </div>
                <div>
                  <h2 className="text-slate-900 mb-2">Validating Account</h2>
                  <p className="text-slate-600">Connecting to UBA Account Validation API...</p>
                </div>
                <Alert>
                  <AlertCircle className="size-4" />
                  <AlertDescription>
                    Please wait while we verify the beneficiary account details
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Step 3: Card Details */}
            {currentStep === 'card-details' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="size-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <CreditCard className="size-6 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-slate-900">Card Details</h2>
                    <p className="text-slate-600 text-sm">Enter your card information for payment</p>
                  </div>
                </div>

                {/* Show validated account */}
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle2 className="size-4 text-green-600" />
                  <AlertDescription>
                    <div className="text-slate-900">
                      <strong>Account Validated Successfully</strong>
                      <p className="text-sm mt-1">
                        <strong>Account Name:</strong> {validatedAccount.accountName}<br/>
                        <strong>Account Type:</strong> {validatedAccount.accountType}
                      </p>
                    </div>
                  </AlertDescription>
                </Alert>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number *</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.cardNumber}
                    onChange={(e) => {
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
                    onChange={(e) => updateCardField('cardHolderName', e.target.value.toUpperCase())}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date *</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={cardDetails.expiryDate}
                      onChange={(e) => {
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
                      onChange={(e) => updateCardField('cvv', e.target.value.replace(/\D/g, '').slice(0, 3))}
                      maxLength={3}
                    />
                  </div>
                </div>

                <Alert className="border-blue-200 bg-blue-50">
                  <Shield className="size-4 text-blue-600" />
                  <AlertDescription>
                    Your card details are secured with MPGS (Mastercard Payment Gateway Services) encryption. 
                    You'll be redirected to a secure payment page for 3DS verification.
                  </AlertDescription>
                </Alert>

                <Button 
                  className="w-full" 
                  onClick={handleCardSubmission}
                  disabled={!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv || !cardDetails.cardHolderName}
                >
                  Proceed to Secure Payment
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            )}

            {/* Step 4: MPGS Processing */}
            {currentStep === 'mpgs-processing' && (
              <div className="space-y-6 py-12 text-center">
                <div className="size-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Shield className="size-10 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-slate-900 mb-2">MPGS Processing</h2>
                  <p className="text-slate-600">Performing card tokenization...</p>
                </div>
                <div className="max-w-md mx-auto space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-600 text-sm">Card Tokenization</span>
                    <Loader2 className="size-4 text-purple-600 animate-spin" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg opacity-50">
                    <span className="text-slate-600 text-sm">3DS Verification</span>
                    <div className="size-4 border-2 border-slate-300 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg opacity-50">
                    <span className="text-slate-600 text-sm">Payment Authorization</span>
                    <div className="size-4 border-2 border-slate-300 rounded-full" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: 3DS Verification */}
            {currentStep === '3ds-verification' && (
              <div className="space-y-6 py-12 text-center">
                <div className="size-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Lock className="size-10 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-slate-900 mb-2">3D Secure Verification</h2>
                  <p className="text-slate-600">Verifying with your bank's secure authentication...</p>
                </div>
                <div className="max-w-md mx-auto space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-slate-600 text-sm">Card Tokenization</span>
                    <CheckCircle2 className="size-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                    <span className="text-slate-600 text-sm">3DS Verification</span>
                    <Loader2 className="size-4 text-purple-600 animate-spin" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg opacity-50">
                    <span className="text-slate-600 text-sm">Payment Authorization</span>
                    <div className="size-4 border-2 border-slate-300 rounded-full" />
                  </div>
                </div>
                <Alert className="max-w-md mx-auto">
                  <AlertCircle className="size-4" />
                  <AlertDescription>
                    You may be redirected to your bank's page for additional verification
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Step 6: Payment Authorization */}
            {currentStep === 'payment-authorization' && (
              <div className="space-y-6 py-12 text-center">
                <div className="size-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Key className="size-10 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-slate-900 mb-2">Payment Authorization</h2>
                  <p className="text-slate-600">Authorizing payment with MPGS...</p>
                </div>
                <div className="max-w-md mx-auto space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-slate-600 text-sm">Card Tokenization</span>
                    <CheckCircle2 className="size-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-slate-600 text-sm">3DS Verification</span>
                    <CheckCircle2 className="size-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <span className="text-slate-600 text-sm">Payment Authorization</span>
                    <Loader2 className="size-4 text-orange-600 animate-spin" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 7: FTS Transfer */}
            {currentStep === 'fts-transfer' && (
              <div className="space-y-6 py-12 text-center">
                <div className="size-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <ArrowRight className="size-10 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-slate-900 mb-2">Processing Transfer</h2>
                  <p className="text-slate-600">Crediting beneficiary UBA account via Fund Transfer Service...</p>
                </div>
                <Alert className="max-w-md mx-auto border-green-200 bg-green-50">
                  <CheckCircle2 className="size-4 text-green-600" />
                  <AlertDescription>
                    <strong className="text-slate-900">MPGS Authorization Successful</strong><br/>
                    <span className="text-sm">Initiating fund transfer to beneficiary account</span>
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Step 8: Confirmation */}
            {currentStep === 'confirmation' && (
              <div className="space-y-6 py-8">
                <div className="text-center mb-6">
                  <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-in zoom-in">
                    <CheckCircle2 className="size-10 text-green-600" />
                  </div>
                  <h2 className="text-slate-900 mb-2">Transfer Successful!</h2>
                  <p className="text-slate-600">Your payment has been processed and the account has been credited</p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-1">Transaction Reference</p>
                    <p className="text-slate-900 font-mono">{transactionData.referenceNumber}</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-1">Transaction ID</p>
                    <p className="text-slate-900 font-mono">{transactionData.transactionId}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-slate-600 text-xs mb-1">Amount</p>
                      <p className="text-slate-900">₦{parseFloat(paymentData.amount).toLocaleString()}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-slate-600 text-xs mb-1">Date & Time</p>
                      <p className="text-slate-900 text-sm">
                        {new Date(transactionData.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-1">Beneficiary</p>
                    <p className="text-slate-900">{validatedAccount.accountName}</p>
                    <p className="text-slate-600 text-sm">Account: {paymentData.accountNumber}</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-1">Depositor</p>
                    <p className="text-slate-900">{paymentData.depositorName}</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-1">Narration</p>
                    <p className="text-slate-900">{paymentData.purpose}</p>
                  </div>
                </div>

                <Alert className="border-blue-200 bg-blue-50">
                  <CheckCircle2 className="size-4 text-blue-600" />
                  <AlertDescription>
                    <strong>Confirmation sent:</strong> Email confirmation sent to depositor. 
                    SMS notification sent to beneficiary (if enabled).
                  </AlertDescription>
                </Alert>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1">
                    Download Receipt
                  </Button>
                  <Button className="flex-1" onClick={onComplete}>
                    Back to Dashboard
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h3 className="text-slate-900 mb-4">Transaction Summary</h3>
              
              <div className="space-y-4">
                {currentStep !== 'payment-details' && (
                  <>
                    <div>
                      <p className="text-slate-600 text-xs mb-1">Beneficiary Account</p>
                      <p className="text-slate-900 text-sm font-mono">{paymentData.accountNumber}</p>
                      {validatedAccount.isValid && (
                        <p className="text-green-600 text-xs mt-1">✓ {validatedAccount.accountName}</p>
                      )}
                    </div>

                    <div>
                      <p className="text-slate-600 text-xs mb-1">Amount</p>
                      <p className="text-slate-900 text-2xl">₦{parseFloat(paymentData.amount || '0').toLocaleString()}</p>
                    </div>

                    <div>
                      <p className="text-slate-600 text-xs mb-1">Depositor</p>
                      <p className="text-slate-900 text-sm">{paymentData.depositorName}</p>
                    </div>

                    {paymentData.purpose && (
                      <div>
                        <p className="text-slate-600 text-xs mb-1">Purpose</p>
                        <p className="text-slate-900 text-sm">{paymentData.purpose}</p>
                      </div>
                    )}
                  </>
                )}

                {currentStep === 'confirmation' && (
                  <div className="pt-4 border-t">
                    <div className="flex items-center gap-2 text-green-600 mb-2">
                      <CheckCircle2 className="size-4" />
                      <p className="text-sm">Transfer Complete</p>
                    </div>
                    <p className="text-xs text-slate-600">
                      Reference: {transactionData.referenceNumber}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t">
                <h4 className="text-slate-900 text-sm mb-3">Processing Steps</h4>
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 text-xs ${['account-validation', 'card-details', 'mpgs-processing', '3ds-verification', 'payment-authorization', 'fts-transfer', 'confirmation'].includes(currentStep) ? 'text-green-600' : 'text-slate-400'}`}>
                    <CheckCircle2 className="size-3" />
                    <span>Account Validated</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${['mpgs-processing', '3ds-verification', 'payment-authorization', 'fts-transfer', 'confirmation'].includes(currentStep) ? 'text-green-600' : 'text-slate-400'}`}>
                    <CheckCircle2 className="size-3" />
                    <span>Card Tokenized</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${['payment-authorization', 'fts-transfer', 'confirmation'].includes(currentStep) ? 'text-green-600' : 'text-slate-400'}`}>
                    <CheckCircle2 className="size-3" />
                    <span>3DS Verified</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${['fts-transfer', 'confirmation'].includes(currentStep) ? 'text-green-600' : 'text-slate-400'}`}>
                    <CheckCircle2 className="size-3" />
                    <span>Payment Authorized</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${currentStep === 'confirmation' ? 'text-green-600' : 'text-slate-400'}`}>
                    <CheckCircle2 className="size-3" />
                    <span>Account Credited</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Detailed System Architecture */}
        <Card className="mt-6 p-6 bg-slate-50">
          <h3 className="text-slate-900 mb-4">System Architecture & Integration Flow</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-3">
                <div className="size-8 bg-blue-100 rounded flex items-center justify-center">
                  <Building2 className="size-4 text-blue-600" />
                </div>
                <h4 className="text-slate-900 text-sm">UBA APIs</h4>
              </div>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Account Validation API</li>
                <li>• Fund Transfer Service (FTS)</li>
                <li>• Real-time account verification</li>
                <li>• Instant credit posting</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-3">
                <div className="size-8 bg-purple-100 rounded flex items-center justify-center">
                  <Shield className="size-4 text-purple-600" />
                </div>
                <h4 className="text-slate-900 text-sm">MPGS Gateway</h4>
              </div>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Card tokenization</li>
                <li>• 3D Secure (3DS) verification</li>
                <li>• Payment authorization</li>
                <li>• PCI DSS compliant</li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-3">
                <div className="size-8 bg-green-100 rounded flex items-center justify-center">
                  <CheckCircle2 className="size-4 text-green-600" />
                </div>
                <h4 className="text-slate-900 text-sm">Notifications</h4>
              </div>
              <ul className="space-y-1 text-xs text-slate-600">
                <li>• Email to depositor</li>
                <li>• SMS to beneficiary (optional)</li>
                <li>• Real-time status updates</li>
                <li>• Transaction receipts</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}