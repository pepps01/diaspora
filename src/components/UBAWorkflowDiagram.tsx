import { ArrowDown, Building2, CheckCircle2, CreditCard, Shield, Lock, Key, ArrowRight, User, FileText, Send } from 'lucide-react';
import { Card } from './ui/card';

export function UBAWorkflowDiagram() {
  const steps = [
    {
      id: 1,
      title: 'User Initiates Transfer',
      description: 'User visits UBA website and selects Card-to-Account payment',
      icon: User,
      color: 'blue',
      details: [
        'Access UBA payment portal',
        'Select card payment option',
        'Begin transaction flow'
      ]
    },
    {
      id: 2,
      title: 'Payment Details Entry',
      description: 'User inputs required payment information',
      icon: FileText,
      color: 'blue',
      details: [
        'Beneficiary UBA account number',
        'Transfer amount',
        'Depositor name',
        'Purpose/narration'
      ]
    },
    {
      id: 3,
      title: 'Account Validation',
      description: 'System validates beneficiary account using UBA API',
      icon: Building2,
      color: 'green',
      details: [
        'UBA Account Validation API call',
        'Verify account existence',
        'Retrieve account name',
        'Confirm account status'
      ]
    },
    {
      id: 4,
      title: 'Card Details Entry',
      description: 'User enters card information for payment',
      icon: CreditCard,
      color: 'purple',
      details: [
        'Card number',
        'Expiry date',
        'CVV',
        'Cardholder name'
      ]
    },
    {
      id: 5,
      title: 'MPGS Redirect',
      description: 'Redirected to MPGS secure payment page',
      icon: Shield,
      color: 'purple',
      details: [
        'Secure SSL connection',
        'MPGS hosted payment page',
        'PCI DSS compliant environment',
        'Card tokenization begins'
      ]
    },
    {
      id: 6,
      title: '3DS Verification',
      description: 'MPGS performs 3D Secure authentication',
      icon: Lock,
      color: 'purple',
      details: [
        'Bank authentication page',
        'OTP or biometric verification',
        'Cardholder identity confirmed',
        'Enhanced security layer'
      ]
    },
    {
      id: 7,
      title: 'Payment Authorization',
      description: 'MPGS authorizes the payment',
      icon: Key,
      color: 'orange',
      details: [
        'Card issuer approval',
        'Funds availability check',
        'Authorization code generated',
        'Transaction approved'
      ]
    },
    {
      id: 8,
      title: 'UBA Fund Transfer',
      description: 'Backend triggers UBA Fund Transfer Service',
      icon: ArrowRight,
      color: 'orange',
      details: [
        'FTS API called',
        'Beneficiary account credited',
        'Real-time posting',
        'Transaction recorded'
      ]
    },
    {
      id: 9,
      title: 'Confirmation & Notifications',
      description: 'System sends transaction confirmations',
      icon: Send,
      color: 'green',
      details: [
        'Email to depositor',
        'SMS to beneficiary (optional)',
        'Transaction receipt',
        'Dashboard status update'
      ]
    },
    {
      id: 10,
      title: 'Transaction Complete',
      description: 'Final status displayed to user',
      icon: CheckCircle2,
      color: 'green',
      details: [
        'Success confirmation',
        'Transaction reference',
        'Downloadable receipt',
        'Account updated'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-slate-900 mb-2">Complete UBA Transfer Workflow</h2>
        <p className="text-slate-600">End-to-end transaction flow from initiation to completion</p>
      </div>

      {/* Workflow Steps */}
      <div className="relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;
          const colorClasses = {
            blue: 'bg-blue-500 border-blue-200',
            green: 'bg-green-500 border-green-200',
            purple: 'bg-purple-500 border-purple-200',
            orange: 'bg-orange-500 border-orange-200',
          };

          return (
            <div key={step.id} className="relative">
              <Card className="p-6 mb-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className={`size-16 ${colorClasses[step.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center text-white`}>
                      <Icon className="size-8" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            Step {step.id}
                          </span>
                          <h3 className="text-slate-900">{step.title}</h3>
                        </div>
                        <p className="text-slate-600 text-sm">{step.description}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 grid md:grid-cols-2 gap-2">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="size-4 text-green-500 flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {!isLast && (
                <div className="flex justify-center -my-3 relative z-10">
                  <div className="bg-slate-200 rounded-full p-2">
                    <ArrowDown className="size-5 text-slate-600" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Integration Architecture */}
      <Card className="p-6 bg-gradient-to-r from-slate-50 to-blue-50">
        <h3 className="text-slate-900 mb-4">System Integration Architecture</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="size-5 text-blue-600" />
              <h4 className="text-slate-900 text-sm">UBA Banking APIs</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><strong>Account Validation API:</strong> Real-time account verification</li>
              <li><strong>Fund Transfer Service (FTS):</strong> Instant credit posting</li>
              <li><strong>Transaction Status:</strong> Real-time updates</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg border-2 border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="size-5 text-purple-600" />
              <h4 className="text-slate-900 text-sm">MPGS Gateway</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><strong>Card Tokenization:</strong> Secure card data handling</li>
              <li><strong>3D Secure:</strong> Enhanced authentication</li>
              <li><strong>Payment Authorization:</strong> Real-time approval</li>
              <li><strong>PCI DSS Compliant:</strong> Industry-standard security</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg border-2 border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <Send className="size-5 text-green-600" />
              <h4 className="text-slate-900 text-sm">Notification System</h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><strong>Email:</strong> Depositor confirmation</li>
              <li><strong>SMS:</strong> Beneficiary notification (opt-in)</li>
              <li><strong>Dashboard:</strong> Real-time status updates</li>
              <li><strong>Receipts:</strong> Downloadable transaction proof</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Security Features */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-slate-900 mb-4">Security & Compliance</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-slate-900 text-sm mb-2">Security Measures</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>• End-to-end SSL/TLS encryption</li>
              <li>• PCI DSS Level 1 compliance</li>
              <li>• Card tokenization (no storage of card data)</li>
              <li>• 3D Secure authentication</li>
              <li>• Real-time fraud detection</li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-900 text-sm mb-2">Transaction Features</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li>• Instant account validation</li>
              <li>• Real-time fund posting</li>
              <li>• Automated reconciliation</li>
              <li>• Transaction tracking & audit trail</li>
              <li>• Multiple notification channels</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
