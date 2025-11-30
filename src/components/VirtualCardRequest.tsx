// import { ArrowLeft, CreditCard, CheckCircle2 } from 'lucide-react';
// import { Button } from './ui/button';
// import { Card } from './ui/card';
// // import { Button } from './ui/button';
// // import { Card } from './ui/card';

// interface VirtualCardRequestProps {
//   onBack: () => void;
// }

// export function VirtualCardRequest({ onBack }: VirtualCardRequestProps) {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-[#c8102e]/5 p-8">
//       <div className="max-w-4xl mx-auto">
//         <Button variant="ghost" onClick={onBack} className="mb-6 text-slate-600 hover:text-[#c8102e]">
//           <ArrowLeft className="mr-2 size-4" />
//           Back to Dashboard
//         </Button>

//         <Card className="p-8 border-[#c8102e]/20">
//           <div className="text-center space-y-6">
//             <div className="size-20 bg-[#c8102e]/10 rounded-full flex items-center justify-center mx-auto">
//               <CreditCard className="size-10 text-[#c8102e]" />
//             </div>
//             <h1 className="text-slate-900">Virtual Card Request</h1>
//             <p className="text-slate-600 max-w-md mx-auto">
//               Request instant virtual cards for your online transactions. Get started in minutes!
//             </p>

//             <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto pt-8">
//               <Card className="p-6 border-[#c8102e]/20">
//                 <h3 className="text-slate-900 mb-2">Debit Card</h3>
//                 <p className="text-slate-600 text-sm mb-4">For everyday purchases and online shopping</p>
//                 <Button className="w-full bg-[#c8102e] hover:bg-[#a00d25]">
//                   Request Debit Card
//                 </Button>
//               </Card>

//               <Card className="p-6 border-[#c8102e]/20">
//                 <h3 className="text-slate-900 mb-2">Credit Card</h3>
//                 <p className="text-slate-600 text-sm mb-4">Build credit while you spend</p>
//                 <Button className="w-full bg-[#c8102e] hover:bg-[#a00d25]">
//                   Request Credit Card
//                 </Button>
//               </Card>
//             </div>

//             <div className="pt-8">
//               <div className="flex items-start gap-3 max-w-md mx-auto text-left bg-green-50 p-4 rounded-lg">
//                 <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
//                 <div>
//                   <p className="text-sm text-slate-900">
//                     <strong>Instant Approval:</strong> Get your virtual card details immediately after approval
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }
