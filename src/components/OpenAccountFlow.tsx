import { ArrowLeft, UserPlus, CheckCircle2, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
// import { Button } from './ui/button';
// import { Card } from './ui/card';

interface OpenAccountFlowProps {
  onBack: () => void;
  onAccountOpened?: () => void;
}

export function OpenAccountFlow({ onBack, onAccountOpened }: OpenAccountFlowProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-[#c8102e]/5 p-8">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
          <ArrowLeft className="mr-2 size-4" />
          Back to Dashboard
        </Button>

        <Card className="p-8 border-[#c8102e]/20 mb-6">
          <div className="text-center space-y-6">
            <div className="size-20 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto">
              <UserPlus className="size-10 text-[#c8102e]" />
            </div>
            <h1 className="text-slate-900">Open Your UBA Account</h1>
            <p className="text-slate-600 max-w-md mx-auto">
              Open a full UBA account and unlock exclusive benefits including 50% discount on all transactions!
            </p>
          </div>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="p-6 border-[#c8102e]/20">
            <div className="size-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="size-6 text-green-600" />
            </div>
            <h3 className="text-slate-900 mb-2">Fast Approval</h3>
            <p className="text-slate-600 text-sm">Get your account approved in less than 24 hours</p>
          </Card>

          <Card className="p-6 border-[#c8102e]/20">
            <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
              <Star className="size-6 text-orange-600" />
            </div>
            <h3 className="text-slate-900 mb-2">50% Discount</h3>
            <p className="text-slate-600 text-sm">Enjoy reduced rates on all your transactions</p>
          </Card>

          <Card className="p-6 border-[#c8102e]/20">
            <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="size-6 text-blue-600" />
            </div>
            <h3 className="text-slate-900 mb-2">Full Access</h3>
            <p className="text-slate-600 text-sm">Access all UBA banking services and features</p>
          </Card>
        </div>

        <Card className="p-8 text-center border-[#c8102e]/20">
          <h2 className="text-slate-900 mb-4">Ready to get started?</h2>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">
            Complete your account opening in just a few simple steps
          </p>
          <Button size="lg" className="bg-[#c8102e] hover:bg-[#a00d25]">
            Start Application
          </Button>
        </Card>
      </div>
    </div>
  );
}