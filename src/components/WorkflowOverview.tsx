import { ArrowRight, Users, LogIn, CreditCard, ArrowLeftRight, Workflow, Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface WorkflowOverviewProps {
  onNavigate: (screen: 'signup' | 'signin' | 'dashboard' | 'uba-transfer') => void;
}

export function WorkflowOverview({ onNavigate }: WorkflowOverviewProps) {
  const workflows = [
    {
      id: 'signup',
      title: 'Customer Channel Sign-up',
      description: 'Multi-step registration process with personal info, business details, and verification',
      icon: Users,
      steps: ['Personal Info', 'Business Details', 'Verification', 'Setup Complete'],
      color: 'bg-blue-500',
    },
    {
      id: 'signin',
      title: 'Customer Sign-in',
      description: 'Secure authentication with email and password, plus 2FA support',
      icon: LogIn,
      steps: ['Enter Credentials', 'Two-Factor Auth', 'Access Dashboard'],
      color: 'bg-green-500',
    },
    {
      id: 'card-issuance',
      title: 'Virtual Card Issuance',
      description: 'Create virtual debit/credit cards with customizable limits and controls',
      icon: CreditCard,
      steps: ['Select Card Type', 'Set Limits', 'Configure Settings', 'Card Created'],
      color: 'bg-purple-500',
    },
    {
      id: 'card-transfer',
      title: 'Card to Account Transfer',
      description: 'Transfer funds from virtual card balance to linked bank accounts',
      icon: ArrowLeftRight,
      steps: ['Select Card', 'Choose Account', 'Enter Amount', 'Confirm Transfer'],
      color: 'bg-orange-500',
    },
    {
      id: 'uba-transfer',
      title: 'Card to UBA Account Transfer',
      description: 'Seamless fund transfer to UBA accounts with MPGS secure payment gateway',
      icon: Building2,
      steps: ['Payment Details', 'Validate Account', 'MPGS Processing', 'Transfer Complete'],
      color: 'bg-red-500',
    },
  ];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Workflow className="size-10 text-blue-600" />
          </div>
          <h1 className="text-slate-900 mb-3">Affiliate Banking Platform</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            High-fidelity workflow design showcasing customer onboarding, authentication, 
            virtual card management, and seamless fund transfers.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 justify-center mb-8">
          <Button size="lg" onClick={() => onNavigate('signup')}>
            Get Started
            <ArrowRight className="ml-2 size-4" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => onNavigate('signin')}>
            Sign In
          </Button>
        </div>

        {/* UBA Transfer CTA */}
        <Card className="p-6 mb-12 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-16 bg-red-500 rounded-lg flex items-center justify-center text-white">
                <Building2 className="size-8" />
              </div>
              <div>
                <h3 className="text-slate-900 mb-1">New: Card to UBA Account Transfer</h3>
                <p className="text-slate-600 text-sm">
                  Pay directly to UBA accounts with secure MPGS payment gateway integration
                </p>
              </div>
            </div>
            <Button onClick={() => onNavigate('uba-transfer')} size="lg">
              Try UBA Transfer
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </Card>

        {/* Workflow Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {workflows.map((workflow) => {
            const Icon = workflow.icon;
            return (
              <Card key={workflow.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`${workflow.color} p-3 rounded-lg text-white`}>
                    <Icon className="size-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-slate-900 mb-2">{workflow.title}</h3>
                    <p className="text-slate-600 text-sm">{workflow.description}</p>
                  </div>
                </div>

                {/* Workflow Steps Visualization */}
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-2">
                    {workflow.steps.map((step, index) => (
                      <div key={index} className="flex-1">
                        <div className="flex items-center">
                          <div className="flex flex-col items-center flex-1">
                            <div className={`size-8 rounded-full ${workflow.color} text-white flex items-center justify-center text-sm`}>
                              {index + 1}
                            </div>
                            <p className="text-xs text-slate-600 mt-2 text-center">{step}</p>
                          </div>
                          {index < workflow.steps.length - 1 && (
                            <div className={`h-0.5 ${workflow.color} opacity-30 flex-1 -mt-6`} />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Platform Features */}
        <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <h2 className="text-slate-900 mb-4 text-center">Platform Features</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-white p-4 rounded-lg shadow-sm mb-3">
                <Users className="size-8 text-blue-600 mx-auto" />
              </div>
              <h4 className="text-slate-900 mb-2">Multi-Channel Onboarding</h4>
              <p className="text-slate-600 text-sm">Streamlined registration for individuals and businesses</p>
            </div>
            <div className="text-center">
              <div className="bg-white p-4 rounded-lg shadow-sm mb-3">
                <CreditCard className="size-8 text-purple-600 mx-auto" />
              </div>
              <h4 className="text-slate-900 mb-2">Virtual Card Management</h4>
              <p className="text-slate-600 text-sm">Instant card creation with customizable controls</p>
            </div>
            <div className="text-center">
              <div className="bg-white p-4 rounded-lg shadow-sm mb-3">
                <ArrowLeftRight className="size-8 text-orange-600 mx-auto" />
              </div>
              <h4 className="text-slate-900 mb-2">Seamless Transfers</h4>
              <p className="text-slate-600 text-sm">Quick and secure fund movements between accounts</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}