import { useState } from 'react';
import { ArrowLeft, ArrowRight, CreditCard, DollarSign, Shield, CheckCircle2, Copy, Check } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Switch } from '../../components/ui/switch';
import { useNavigate } from "react-router-dom";

interface VirtualCardIssuanceProps {
  onComplete: () => void;
  onCancel: () => void;
}

// export function VirtualCardIssuance({ onComplete, onCancel }: VirtualCardIssuanceProps) {
export function VirtualCardIssuance() {

const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [cardData, setCardData] = useState({
    cardType: '',
    cardName: '',
    spendingLimit: '',
    limitPeriod: 'monthly',
    categoryRestrictions: false,
    internationalEnabled: true,
    onlineOnly: false,
  });

  const [generatedCard, setGeneratedCard] = useState({
    number: '4532 7891 2345 6789',
    cvv: '123',
    expiry: '12/28',
  });

  const steps = [
    { number: 1, title: 'Card Type', icon: CreditCard },
    { number: 2, title: 'Set Limits', icon: DollarSign },
    { number: 3, title: 'Security', icon: Shield },
    { number: 4, title: 'Card Created', icon: CheckCircle2 },
  ];

  const updateField = (field: string, value: any) => {
    setCardData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
        // directed to go back
    //   onComplete();
    navigate(-1)

    }
  };
  const onCancel = () =>{
    console.log("Cancel function")
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onCancel} className="mb-4">
            <ArrowLeft className="mr-2 size-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-slate-900 mb-2">Virtual Card Issuance</h1>
          <p className="text-slate-600">Create a new virtual card with customizable limits and controls</p>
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
                      isCurrent ? 'bg-purple-600 text-white' :
                      'bg-slate-200 text-slate-400'
                    }`}>
                      {isCompleted ? <Check className="size-6" /> : <Icon className="size-6" />}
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
                  <h2 className="text-slate-900 mb-4">Select Card Type</h2>
                  <p className="text-slate-600 mb-6">Choose the type of virtual card you want to create</p>
                </div>

                <div className="space-y-2">
                  <Label>Card Type *</Label>
                  <div className="grid gap-3">
                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      cardData.cardType === 'debit' ? 'border-purple-600 bg-purple-50' : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input
                        type="radio"
                        name="cardType"
                        value="debit"
                        checked={cardData.cardType === 'debit'}
                        onChange={(e) => updateField('cardType', e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900">Virtual Debit Card</p>
                          <p className="text-slate-600 text-sm">Spend from your available balance</p>
                        </div>
                        <CreditCard className="size-6 text-purple-600" />
                      </div>
                    </label>

                    <label className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      cardData.cardType === 'credit' ? 'border-purple-600 bg-purple-50' : 'border-slate-200 hover:border-slate-300'
                    }`}>
                      <input
                        type="radio"
                        name="cardType"
                        value="credit"
                        checked={cardData.cardType === 'credit'}
                        onChange={(e) => updateField('cardType', e.target.value)}
                        className="sr-only"
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-slate-900">Virtual Credit Card</p>
                          <p className="text-slate-600 text-sm">Use credit line with monthly billing</p>
                        </div>
                        <CreditCard className="size-6 text-purple-600" />
                      </div>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardName">Card Nickname *</Label>
                  <Input
                    id="cardName"
                    placeholder="e.g., Marketing Expenses"
                    value={cardData.cardName}
                    onChange={(e) => updateField('cardName', e.target.value)}
                  />
                  <p className="text-slate-600 text-xs">Give your card a memorable name</p>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Set Spending Limits</h2>
                  <p className="text-slate-600 mb-6">Configure spending controls for your virtual card</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="spendingLimit">Spending Limit *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                    <Input
                      id="spendingLimit"
                      type="number"
                      placeholder="5000"
                      value={cardData.spendingLimit}
                      onChange={(e) => updateField('spendingLimit', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="limitPeriod">Limit Period</Label>
                  <Select value={cardData.limitPeriod} onValueChange={(value) => updateField('limitPeriod', value)}>
                    <SelectTrigger id="limitPeriod">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Label htmlFor="categoryRestrictions" className="cursor-pointer">Category Restrictions</Label>
                    <Switch
                      id="categoryRestrictions"
                      checked={cardData.categoryRestrictions}
                      onCheckedChange={(checked) => updateField('categoryRestrictions', checked)}
                    />
                  </div>
                  <p className="text-slate-600 text-xs">Limit card usage to specific merchant categories</p>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-4">Security Settings</h2>
                  <p className="text-slate-600 mb-6">Configure security features for your card</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <Label htmlFor="international" className="cursor-pointer">International Transactions</Label>
                      <Switch
                        id="international"
                        checked={cardData.internationalEnabled}
                        onCheckedChange={(checked) => updateField('internationalEnabled', checked)}
                      />
                    </div>
                    <p className="text-slate-600 text-xs">Allow purchases from international merchants</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <Label htmlFor="onlineOnly" className="cursor-pointer">Online Only</Label>
                      <Switch
                        id="onlineOnly"
                        checked={cardData.onlineOnly}
                        onCheckedChange={(checked) => updateField('onlineOnly', checked)}
                      />
                    </div>
                    <p className="text-slate-600 text-xs">Restrict card to online transactions only</p>
                  </div>
                </div>

                <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                  <div className="flex gap-3">
                    <Shield className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-slate-900 text-sm mb-1">Enhanced Security</h4>
                      <p className="text-slate-600 text-xs">
                        All transactions are monitored in real-time. You'll receive instant notifications for any card activity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center py-4">
                  <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="size-10 text-green-600" />
                  </div>
                  <h2 className="text-slate-900 mb-2">Card Created Successfully!</h2>
                  <p className="text-slate-600">Your virtual {cardData.cardType} card is ready to use</p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-slate-600 text-xs">Card Number</p>
                        <p className="text-slate-900 font-mono mt-1">{generatedCard.number}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(generatedCard.number.replace(/\s/g, ''))}
                      >
                        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-slate-600 text-xs">Expiry Date</p>
                      <p className="text-slate-900 font-mono mt-1">{generatedCard.expiry}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <p className="text-slate-600 text-xs">CVV</p>
                      <p className="text-slate-900 font-mono mt-1">{generatedCard.cvv}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs">Card Name</p>
                    <p className="text-slate-900 mt-1">{cardData.cardName}</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-slate-600 text-xs">Spending Limit</p>
                    <p className="text-slate-900 mt-1">
                      ${cardData.spendingLimit} / {cardData.limitPeriod}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {currentStep > 1 && currentStep < 4 && (
                <Button variant="outline" onClick={handleBack}>
                  <ArrowLeft className="mr-2 size-4" />
                  Back
                </Button>
              )}
              {currentStep === 1 && <div />}
              
              <Button 
                onClick={handleNext}
                disabled={currentStep === 1 && (!cardData.cardType || !cardData.cardName)}
                className="ml-auto"
              >
                {currentStep === 4 ? 'Back to Dashboard' : 'Continue'}
                {currentStep < 4 && <ArrowRight className="ml-2 size-4" />}
              </Button>
            </div>
          </Card>

          {/* Card Preview */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h3 className="text-slate-900 mb-4">Card Preview</h3>
              <div className="aspect-[1.586] rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 p-6 text-white shadow-lg">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <CreditCard className="size-8 mb-4" />
                    <p className="text-purple-200 text-xs">
                      {cardData.cardType ? `Virtual ${cardData.cardType.charAt(0).toUpperCase() + cardData.cardType.slice(1)}` : 'Virtual Card'}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-lg mb-3">
                      {currentStep >= 4 ? generatedCard.number : '•••• •••• •••• ••••'}
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-purple-200 text-xs">Card Name</p>
                        <p className="text-sm mt-0.5">{cardData.cardName || 'Your Card'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-purple-200 text-xs">Expires</p>
                        <p className="text-sm mt-0.5">{currentStep >= 4 ? generatedCard.expiry : 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {cardData.spendingLimit && (
                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-slate-600 text-xs">Spending Limit</p>
                  <p className="text-slate-900 mt-1">
                    ${cardData.spendingLimit} / {cardData.limitPeriod}
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Workflow Diagram */}
        <Card className="mt-6 p-6 bg-slate-50">
          <h3 className="text-slate-900 mb-4">Card Issuance User Journey</h3>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <CreditCard className="size-5 text-purple-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Select Type</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <DollarSign className="size-5 text-purple-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Set Limits</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <Shield className="size-5 text-purple-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Security</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <CheckCircle2 className="size-5 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Card Ready</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
