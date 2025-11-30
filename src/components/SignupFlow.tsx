import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, User, Building2, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';


interface SignUpFlowProps {
  onComplete: () => void;
  onBackToOverview: () => void;
}

// export function SignUpFlow({ onComplete, onBackToOverview }: SignUpFlowProps) {
export function SignUpFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    // Business Details
    businessName: '',
    businessType: '',
    taxId: '',
    website: '',
    // Verification
    idType: '',
    idNumber: '',
    address: '',
    city: '',
    postalCode: '',
    agreeTerms: false,
  });

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Business Details', icon: Building2 },
    { number: 3, title: 'Verification', icon: Shield },
    { number: 4, title: 'Complete', icon: CheckCircle2 },
  ];

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // onComplete();
      console.log("On complete")
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onBackToOverview =()=>{
    console.log()
  }

  useEffect(() => {
console.log("un handle")
  }, [])
  
  return (
        <div className="min-h-screen relative ">

    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onBackToOverview} className="mb-4">
            <ArrowLeft className="mr-2 size-4" />
            Back to Overview
          </Button>
          <h1 className="text-slate-900 mb-2">Customer Channel Sign-up</h1>
          <p className="text-slate-600">Complete the registration process to access your affiliate banking account</p>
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
                      isCurrent ? 'bg-blue-600 text-white' :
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

        {/* Form Content */}
        <Card className="p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-slate-900 mb-4">Personal Information</h2>
                <p className="text-slate-600 mb-6">Please provide your personal details to get started</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john.doe@example.com"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth *</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-slate-900 mb-4">Business Details</h2>
                <p className="text-slate-600 mb-6">Tell us about your business or affiliate channel</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessName">Business/Channel Name *</Label>
                <Input
                  id="businessName"
                  placeholder="Acme Affiliates Inc."
                  value={formData.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessType">Business Type *</Label>
                <Select value={formData.businessType} onValueChange={(value) => updateField('businessType', value)}>
                  <SelectTrigger id="businessType">
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sole-proprietor">Sole Proprietor</SelectItem>
                    <SelectItem value="llc">LLC</SelectItem>
                    <SelectItem value="corporation">Corporation</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="individual">Individual Affiliate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxId">Tax ID / EIN *</Label>
                  <Input
                    id="taxId"
                    placeholder="XX-XXXXXXX"
                    value={formData.taxId}
                    onChange={(e) => updateField('taxId', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website (Optional)</Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.website}
                    onChange={(e) => updateField('website', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-slate-900 mb-4">Identity Verification</h2>
                <p className="text-slate-600 mb-6">Verify your identity to secure your account</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idType">ID Type *</Label>
                <Select value={formData.idType} onValueChange={(value) => updateField('idType', value)}>
                  <SelectTrigger id="idType">
                    <SelectValue placeholder="Select ID type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="drivers-license">Driver's License</SelectItem>
                    <SelectItem value="national-id">National ID</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="idNumber">ID Number *</Label>
                <Input
                  id="idNumber"
                  placeholder="Enter ID number"
                  value={formData.idNumber}
                  onChange={(e) => updateField('idNumber', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Street Address *</Label>
                <Input
                  id="address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    placeholder="10001"
                    value={formData.postalCode}
                    onChange={(e) => updateField('postalCode', e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-start space-x-2 pt-4">
                <Checkbox
                  id="terms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => updateField('agreeTerms', checked)}
                />
                <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                  I agree to the Terms of Service and Privacy Policy, and authorize identity verification checks
                </Label>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="text-center py-8">
              <div className="size-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="size-10 text-green-600" />
              </div>
              <h2 className="text-slate-900 mb-4">Registration Complete!</h2>
              <p className="text-slate-600 mb-8 max-w-md mx-auto">
                Your affiliate banking account has been created successfully. You can now access your dashboard 
                and start issuing virtual cards.
              </p>
              <div className="bg-slate-50 rounded-lg p-6 max-w-md mx-auto text-left">
                <h3 className="text-slate-900 mb-3">Account Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Name:</span>
                    <span className="text-slate-900">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Email:</span>
                    <span className="text-slate-900">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Business:</span>
                    <span className="text-slate-900">{formData.businessName || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className="text-green-600">Active</span>
                  </div>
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
              disabled={currentStep === 3 && !formData.agreeTerms}
              className="ml-auto"
            >
              {currentStep === 4 ? 'Go to Dashboard' : 'Continue'}
              {currentStep < 4 && <ArrowRight className="ml-2 size-4" />}
            </Button>
          </div>
        </Card>

        {/* Workflow Diagram */}
        <Card className="mt-6 p-6 bg-slate-50">
          <h3 className="text-slate-900 mb-4">Sign-up User Journey</h3>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <User className="size-5 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Enter Details</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <Building2 className="size-5 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Business Info</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <Shield className="size-5 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Verification</p>
            </div>
            <ArrowRight className="size-4 text-slate-400 flex-shrink-0" />
            <div className="flex-shrink-0 bg-white p-3 rounded border text-center min-w-[120px]">
              <CheckCircle2 className="size-5 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-slate-600">Account Active</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
    </div>
  );
}
