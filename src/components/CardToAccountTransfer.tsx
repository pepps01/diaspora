import { useState } from 'react';
import { ArrowLeft, ArrowRight, CreditCard, Building2, DollarSign, CheckCircle2, AlertCircle, Info } from 'lucide-react';

// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Label } from './ui/label';
import { Input } from './ui/input';

interface CardToAccountTransferProps {
  onComplete: () => void;
  onCancel: () => void;
}

export function CardToAccountTransfer({ onComplete, onCancel }: CardToAccountTransferProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [transferData, setTransferData] = useState({
    selectedCard: '',
    selectedAccount: '',
    amount: '',
    note: '',
  });

  const availableCards = [
    { id: '1', name: 'Marketing Card', type: 'Virtual Debit', balance: 5420.50, last4: '4532' },
    { id: '2', name: 'Operations Card', type: 'Virtual Credit', balance: 12350.00, last4: '8765' },
  ];

  const linkedAccounts = [
    { id: '1', name: 'Business Checking', type: 'Checking', bank: 'Chase Bank', last4: '7890' },
    { id: '2', name: 'Savings Account', type: 'Savings', bank: 'Wells Fargo', last4: '3456' },
  ];

  const steps = [
    { number: 1, title: 'Select Card', icon: CreditCard },
    { number: 2, title: 'Choose Account', icon: Building2 },
    { number: 3, title: 'Enter Amount', icon: DollarSign },
    { number: 4, title: 'Confirm', icon: CheckCircle2 },
  ];

  const updateField = (field: string, value: any) => {
    setTransferData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Simulate transfer processing
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const selectedCardData = availableCards.find(c => c.id === transferData.selectedCard);
  const selectedAccountData = linkedAccounts.find(a => a.id === transferData.selectedAccount);
  const transferAmount = parseFloat(transferData.amount) || 0;
  const transferFee = transferAmount * 0.01; // 1% fee
  const totalDeduction = transferAmount + transferFee;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onCancel} className="mb-4">
            <ArrowLeft className="mr-2 size-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-slate-900 mb-2">Card to Account Transfer</h1>
          <p className="text-slate-600">Transfer funds from your virtual card to a linked bank account</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.number;
              const isCurrent = currentStep === step.number;
              
              return (
                <div key={step.number} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`size-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      isCompleted ? 'bg-green-500 text-white' :
                      isCurrent ? 'bg-orange-600 text-white' :
                      'bg-slate-200 text-slate-400'
                    }`}>
                      <Icon className="size-6" />
                    </div>
                    <p className={`text-sm ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-1 flex-1 -mt-8 ${
                      isCompleted ? 'bg-green-500' : 'bg-slate-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <Card className="lg:col-span-2 p-8">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Select Source Card</h2>
                  <p className="text-slate-600 mb-6">Choose which virtual card to transfer from</p>
                </div>

                <div className="space-y-3">
                  {availableCards.map((card) => (
                    <label
                      key={card.id}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        transferData.selectedCard === card.id
                          ? 'border-orange-600 bg-orange-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="card"
                        value={card.id}
                        checked={transferData.selectedCard === card.id}
                        onChange={(e) => updateField('selectedCard', e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="size-12 bg-gradient-to-br from-slate-700 to-slate-900 rounded-lg flex items-center justify-center text-white">
                            <CreditCard className="size-6" />
                          </div>
                          <div>
                            <p className="text-slate-900">{card.name}</p>
                            <p className="text-slate-600 text-sm">{card.type} •••• {card.last4}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-slate-600 text-xs">Available Balance</p>
                          <p className="text-slate-900 text-lg">
                            ${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <Alert>
                  <Info className="size-4" />
                  <AlertDescription>
                    You can only transfer available funds from your virtual cards. Credit cards may have different withdrawal limits.
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Choose Destination Account</h2>
                  <p className="text-slate-600 mb-6">Select the bank account to receive the funds</p>
                </div>

                <div className="space-y-3">
                  {linkedAccounts.map((account) => (
                    <label
                      key={account.id}
                      className={`block p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        transferData.selectedAccount === account.id
                          ? 'border-orange-600 bg-orange-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="account"
                        value={account.id}
                        checked={transferData.selectedAccount === account.id}
                        onChange={(e) => updateField('selectedAccount', e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-4">
                        <div className="size-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Building2 className="size-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-slate-900">{account.name}</p>
                          <p className="text-slate-600 text-sm">{account.bank} - {account.type}</p>
                          <p className="text-slate-500 text-xs mt-1">Account ending in {account.last4}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <Button variant="outline" className="w-full">
                  + Add New Bank Account
                </Button>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Enter Transfer Amount</h2>
                  <p className="text-slate-600 mb-6">Specify how much you want to transfer</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Transfer Amount *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={transferData.amount}
                      onChange={(e) => updateField('amount', e.target.value)}
                      className="pl-10 text-2xl"
                    />
                  </div>
                  {selectedCardData && (
                    <p className="text-slate-600 text-xs">
                      Available: ${selectedCardData.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  )}
                </div>

                {transferAmount > 0 && (
                  <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Transfer Amount</span>
                      <span className="text-slate-900">${transferAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Transfer Fee (1%)</span>
                      <span className="text-slate-900">${transferFee.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex justify-between">
                      <span className="text-slate-900">Total Deduction</span>
                      <span className="text-slate-900">${totalDeduction.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="note">Note (Optional)</Label>
                  <Input
                    id="note"
                    placeholder="Add a note for this transfer"
                    value={transferData.note}
                    onChange={(e) => updateField('note', e.target.value)}
                  />
                </div>

                {selectedCardData && transferAmount > selectedCardData.balance && (
                  <Alert variant="destructive">
                    <AlertCircle className="size-4" />
                    <AlertDescription>
                      Transfer amount exceeds available balance
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Confirm Transfer</h2>
                  <p className="text-slate-600 mb-6">Review the transfer details before confirming</p>
                </div>

                <div className="space-y-4">
                  {/* From Card */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-2">From</p>
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded flex items-center justify-center text-white">
                        <CreditCard className="size-5" />
                      </div>
                      <div>
                        <p className="text-slate-900">{selectedCardData?.name}</p>
                        <p className="text-slate-600 text-sm">•••• {selectedCardData?.last4}</p>
                      </div>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center">
                    <div className="size-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <ArrowRight className="size-5 text-orange-600" />
                    </div>
                  </div>

                  {/* To Account */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs mb-2">To</p>
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-blue-100 rounded flex items-center justify-center">
                        <Building2 className="size-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-slate-900">{selectedAccountData?.name}</p>
                        <p className="text-slate-600 text-sm">{selectedAccountData?.bank}</p>
                      </div>
                    </div>
                  </div>

                  {/* Amount Summary */}
                  <div className="p-6 border-2 border-orange-200 bg-orange-50 rounded-lg">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Transfer Amount</span>
                        <span className="text-slate-900">${transferAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Transfer Fee</span>
                        <span className="text-slate-900">${transferFee.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-orange-200 pt-3 flex justify-between items-center">
                        <span className="text-slate-900">You'll Receive</span>
                        <span className="text-slate-900 text-2xl">${transferAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {transferData.note && (
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-slate-600 text-xs mb-1">Note</p>
                      <p className="text-slate-900 text-sm">{transferData.note}</p>
                    </div>
                  )}
                </div>

                <Alert>
                  <Info className="size-4" />
                  <AlertDescription>
                    Transfers typically complete within 1-3 business days. You'll receive a confirmation email once processed.
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {currentStep > 1 && (
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="mr-2 size-4" />
                  Back
                </Button>
              )}
              {currentStep === 1 && <div />}
              
              <Button 
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !transferData.selectedCard) ||
                  (currentStep === 2 && !transferData.selectedAccount) ||
                  (currentStep === 3 && (!transferData.amount || transferAmount <= 0 || (selectedCardData && transferAmount > selectedCardData.balance)))
                }
                className="ml-auto"
              >
                {currentStep === 4 ? 'Confirm Transfer' : 'Continue'}
                {currentStep < 4 && <ArrowRight className="ml-2 size-4" />}
              </Button>
            </div>
          </Card>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h3 className="text-slate-900 mb-4">Transfer Summary</h3>
              
              <div className="space-y-4">
                {selectedCardData && (
                  <div>
                    <p className="text-slate-600 text-xs mb-1">From Card</p>
                    <p className="text-slate-900 text-sm">{selectedCardData.name}</p>
                    <p className="text-slate-600 text-xs">•••• {selectedCardData.last4}</p>
                  </div>
                )}

                {selectedAccountData && (
                  <div>
                    <p className="text-slate-600 text-xs mb-1">To Account</p>
                    <p className="text-slate-900 text-sm">{selectedAccountData.name}</p>
                    <p className="text-slate-600 text-xs">{selectedAccountData.bank}</p>
                  </div>
                )}

                {transferAmount > 0 && (
                  <>
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-slate-600 text-xs mb-1">Amount</p>
                      <p className="text-slate-900 text-2xl">${transferAmount.toFixed(2)}</p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-lg text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-600">Fee</span>
                        <span className="text-slate-900">${transferFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Total</span>
                        <span className="text-slate-900">${totalDeduction.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Workflow Diagram */}
        <Card className="mt-6 p-6 bg-slate-50">
          <h3 className="text-slate-900 mb-4">Transfer User Journey</h3>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <CreditCard className="size-5 text-orange-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Select Card</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <Building2 className="size-5 text-orange-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Choose Account</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <DollarSign className="size-5 text-orange-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Enter Amount</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <CheckCircle2 className="size-5 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Transfer Complete</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
