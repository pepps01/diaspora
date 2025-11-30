import { CreditCard, ArrowLeftRight, Wallet, TrendingUp, LogOut, Menu, Bell, Settings, Building2 } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';
// import { Button } from './ui/button';
// import { Card } from './ui/card';
// import { Avatar, AvatarFallback } from './ui/avatar';
import { useNavigate } from "react-router-dom";

interface DashboardProps {
  onNavigate: (screen: 'card-issuance' | 'card-transfer' | 'uba-transfer') => void;
  onSignOut: () => void;
}
// { onNavigate, onSignOut }: DashboardProps

const onSignOut =()=>{console.log("No worry")}

export function Dashboard() {
    const navigate = useNavigate();
  
  const cards = [
    { id: '1', name: 'Marketing Card', type: 'Virtual Debit', balance: 5420.50, last4: '4532', status: 'active' },
    { id: '2', name: 'Operations Card', type: 'Virtual Credit', balance: 12350.00, last4: '8765', status: 'active' },
  ];

  const recentTransactions = [
    { id: '1', description: 'Card to Account Transfer', amount: -500.00, date: '2025-11-14', type: 'transfer' },
    { id: '2', description: 'Card Issuance Fee', amount: -5.00, date: '2025-11-13', type: 'fee' },
    { id: '3', description: 'Affiliate Commission', amount: 1250.00, date: '2025-11-12', type: 'credit' },
    { id: '4', description: 'Card to Account Transfer', amount: -750.00, date: '2025-11-11', type: 'transfer' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="size-5" />
              </Button>
              <div>
                <h1 className="text-slate-900">Affiliate Banking</h1>
                <p className="text-slate-600 text-sm">Welcome back, John Doe</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <Bell className="size-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="size-5" />
              </Button>
              {/* <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar> */}
              {/* <Button variant="ghost" onClick={onSignOut} className="hidden sm:flex">
                <LogOut className="mr-2 size-4" />
                Sign Out
              </Button> */}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600 text-sm">Total Balance</p>
              <Wallet className="size-5 text-blue-600" />
            </div>
            <p className="text-slate-900 text-2xl">$17,770.50</p>
            <p className="text-green-600 text-sm mt-1">+12.5% this month</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600 text-sm">Active Cards</p>
              <CreditCard className="size-5 text-purple-600" />
            </div>
            <p className="text-slate-900 text-2xl">2</p>
            <p className="text-slate-600 text-sm mt-1">Virtual cards issued</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600 text-sm">This Month</p>
              <TrendingUp className="size-5 text-green-600" />
            </div>
            <p className="text-slate-900 text-2xl">$3,420</p>
            <p className="text-slate-600 text-sm mt-1">Transactions</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-600 text-sm">Transfers</p>
              <ArrowLeftRight className="size-5 text-orange-600" />
            </div>
            <p className="text-slate-900 text-2xl">8</p>
            <p className="text-slate-600 text-sm mt-1">Completed</p>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 mb-8">
          <h2 className="text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-auto py-6 flex-col gap-2"
              onClick={() => navigate('card-issuance')}
            >
              <div className="size-12 bg-purple-100 rounded-full flex items-center justify-center">
                <CreditCard className="size-6 text-purple-600" />
              </div>
              <div>
                <p className="text-slate-900">Issue Virtual Card</p>
                <p className="text-slate-600 text-sm">Create a new virtual debit or credit card</p>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto py-6 flex-col gap-2"
              onClick={() => navigate('card-transfer')}
            >
              <div className="size-12 bg-orange-100 rounded-full flex items-center justify-center">
                <ArrowLeftRight className="size-6 text-orange-600" />
              </div>
              <div>
                <p className="text-slate-900">Transfer Funds</p>
                <p className="text-slate-600 text-sm">Move money from card to account</p>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="h-auto py-6 flex-col gap-2"
              onClick={() => navigate('uba-transfer')}
            >
              <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Building2 className="size-6 text-blue-600" />
              </div>
              <div>
                <p className="text-slate-900">Transfer to UBA</p>
                <p className="text-slate-600 text-sm">Pay directly to UBA accounts</p>
              </div>
            </Button>
          </div>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Virtual Cards */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-slate-900">Virtual Cards</h2>
              <Button size="sm" onClick={() => navigate('card-issuance')}>
                Add Card
              </Button>
            </div>

            <div className="space-y-4">
              {cards.map((card) => (
                <div key={card.id} className="p-4 rounded-lg bg-gradient-to-br from-slate-900 to-slate-700 text-white">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-slate-300 text-sm">{card.type}</p>
                      <p className="mt-1">{card.name}</p>
                    </div>
                    <CreditCard className="size-6" />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-slate-300 text-xs">Balance</p>
                      <p className="text-2xl mt-1">${card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    </div>
                    <div>
                      <p className="text-slate-300 text-xs">Card Number</p>
                      <p className="mt-1">•••• {card.last4}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Transactions */}
          <Card className="p-6">
            <h2 className="text-slate-900 mb-6">Recent Transactions</h2>
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`size-10 rounded-full flex items-center justify-center ${
                      tx.type === 'credit' ? 'bg-green-100' :
                      tx.type === 'transfer' ? 'bg-orange-100' :
                      'bg-slate-100'
                    }`}>
                      {tx.type === 'credit' ? <TrendingUp className="size-5 text-green-600" /> :
                       tx.type === 'transfer' ? <ArrowLeftRight className="size-5 text-orange-600" /> :
                       <CreditCard className="size-5 text-slate-600" />}
                    </div>
                    <div>
                      <p className="text-slate-900 text-sm">{tx.description}</p>
                      <p className="text-slate-600 text-xs">{tx.date}</p>
                    </div>
                  </div>
                  <p className={`${tx.amount > 0 ? 'text-green-600' : 'text-slate-900'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}