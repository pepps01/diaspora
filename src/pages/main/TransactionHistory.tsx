import { useState } from 'react';
import { ArrowLeft, Send, Building2, Clock, Shield, CreditCard, CheckCircle2, Loader2, AlertCircle, Lock, Bell, LogOut, User, Menu, ChevronLeft, Download, Home, Percent, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';

import { useNavigate } from "react-router-dom";


interface SendMoneyFlowProps {
  onBack: () => void;
}

const mockTransactions = [
  { id: 1, type: 'transfer', desc: 'Transfer to SUNNY PEPPLE', amount: 0.09, date: 'Nov 26th, 01:49:54', status: 'Successful', direction: 'out' },
  { id: 2, type: 'transfer', desc: 'OWealth Interest Earned', amount: 0.09, date: 'Nov 25th, 01:22:56', status: 'Successful', direction: 'out' },
  { id: 3, type: 'transfer', desc: 'Transfer to ADE KAYODE SHITU', amount: 3000.00, date: 'Nov 20th, 08:40:30', status: 'Successful', direction: 'out' },
  { id: 4, type: 'transfer', desc: 'Transfer to ROY NABA', amount: 5000.04, date: 'Nov 20th, 01:43:04', status: 'In Progress', direction: 'out' },
  { id: 5, type: 'transfer', desc: 'Transfer to SUNNY PEPPLE', amount: 9000.04, date: 'Nov 20th, 01:43:04', status: 'Successful', direction: 'out' },
  { id: 6, type: 'transfer', desc: 'Transfer to PORT-HARCOURT', amount: 400.04, date: 'Nov 20th, 01:43:04', status: 'Successful', direction: 'out' },
  { id: 7, type: 'transfer', desc: 'Transfer to LAGOS OFFICIAL', amount: 500.00, date: 'Nov 20th, 01:43:04', status: 'Successful', direction: 'out' },
  { id: 8, type: 'transfer', desc: 'Transfer to KARDINAL OFFICIAL', amount: 1000.04, date: 'Nov 20th, 01:43:04', status: 'Successful', direction: 'out' },
];


const TransactionListItem = ({ item }:any ) => {
    const isIncoming = item.direction === 'in';
    const amountColor = isIncoming ? 'text-green-600' : 'text-slate-700';
    const amountSign = isIncoming ? '+' : '–';
    const statusColor = 'text-green-500';
    
    // Choose icon based on type
    // const IconComponent = item.type === 'interest' ? Percent : Home;
    const iconBg = item.type === 'transfer' ? 'bg-purple-100 text-purple-600' : 'bg-slate-100 text-slate-600';

    return (
        <div className="flex justify-between items-center py-4 border-b border-slate-100 last:border-b-0">
            {/* Left Side: Icon and Details */}
            <div className="flex items-center space-x-3">
                <div className={`size-8 rounded-full flex items-center justify-center ${iconBg}`}>
                    {/* <IconComponent className="size-4" /> */}
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-500">{item.desc}</p>
                    <p className="text-xs text-slate-500">{item.date}</p>
                </div>
            </div>

            {/* Right Side: Amount and Status */}
            <div className="text-right">
                <p className={`text-sm font-semibold ${amountColor}`}>
                    {amountSign}₦{item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <p className={`text-xs ${item.status != "Successful" ? "text-slate-500": "text-green-500"}`}>{item.status}</p>
            </div>
        </div>
    );
}

export function TransacctionHistory() {
  const navigate = useNavigate();

  const onBack = ()=>{
    navigate(-1)
  }

  const totalIn = 15226.93;
    const totalOut = 51950.00;
    
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-[#c8102e]/5 p-8 ">
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
          <ArrowLeft className="mr-2 size-4" />
          Back to Dashboard
        </Button>

            <div className='max-auto w-full'>
                <Card className='lg:col-span-2 p-4 border-[#c8102e]/2'>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="size-12 bg-[#c8102e]/10 rounded-full flex items-center justify-center">
                             <CreditCard className="size-6 text-[#c8102e]" />
                        </div>
                        <div>
                            <h2 className="text-slate-900">Transaction History</h2>
                            <p className="text-slate-600 text-sm">You can view transaction history</p>
                        </div>
                    </div>
                </Card>

                {/* <div className="flex space-x-2 p-4 border-b border-slate-100">
                <div className="flex-1">
                    <select className="w-full text-sm py-2 px-3 border border-slate-300 rounded-lg appearance-none bg-white">
                        <option>All Categories</option>
                    </select>
                </div>
                <div className="flex-1">
                    <select className="w-full text-sm py-2 px-3 border border-slate-300 rounded-lg appearance-none bg-white">
                        <option>All Status</option>
                    </select>
                </div>
            </div> */}

            
                <div className=' space-y-6 bg-white'>
                    {/* 3. Monthly Summary Header */}
                    <div className="px-4 py-4 bg-slate-50 border-b border-slate-200">
                        <div className="flex justify-between items-center mb-1">
                            <h2 className="text-base font-semibold text-slate-800 flex items-center">
                                Nov 2025
                                {/* Dropdown arrow next to month */}
                                <svg className="ml-1 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </h2>
                            <button className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center space-x-1">
                                <TrendingUp className="size-3" />
                                <span>Analysis</span>
                            </button>
                        </div>
                        <p className="text-xs text-slate-600">
                            In: <span className="font-medium text-green-600">₦{totalIn.toLocaleString()}</span> &nbsp;
                            Out: <span className="font-medium text-slate-800">₦{totalOut.toLocaleString()}</span>
                        </p>
                    </div>


                    {/* 4. Transaction List */}
                    <div className="divide-y divide-slate-900 px-4">
                        {mockTransactions.map(item => (
                            <TransactionListItem key={item.id} item={item} />
                        ))}
                    </div>
                </div>
                </div>
          </div>
    </div>
  );
}