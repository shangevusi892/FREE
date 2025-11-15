import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Plus, CreditCard } from 'lucide-react';

interface Debt {
  id: string;
  name: string;
  totalAmount: number;
  weeklyPayment: number;
  paidAmount: number;
}

export default function Debt() {
  const [debtName, setDebtName] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [weeklyPayment, setWeeklyPayment] = useState('');
  const [debts, setDebts] = useState<Debt[]>([]);
  const [selectedDebt, setSelectedDebt] = useState<string | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');

  const handleAddDebt = () => {
    if (debtName && totalAmount && weeklyPayment) {
      setDebts([
        ...debts,
        {
          id: Date.now().toString(),
          name: debtName,
          totalAmount: parseFloat(totalAmount),
          weeklyPayment: parseFloat(weeklyPayment),
          paidAmount: 0,
        },
      ]);
      setDebtName('');
      setTotalAmount('');
      setWeeklyPayment('');
    }
  };

  const handleMakePayment = () => {
    if (selectedDebt && paymentAmount) {
      setDebts(
        debts.map((debt) =>
          debt.id === selectedDebt
            ? { ...debt, paidAmount: Math.min(debt.paidAmount + parseFloat(paymentAmount), debt.totalAmount) }
            : debt
        )
      );
      setPaymentAmount('');
      setSelectedDebt(null);
    }
  };

  const totalDebt = debts.reduce((sum, debt) => sum + debt.totalAmount, 0);
  const totalPaid = debts.reduce((sum, debt) => sum + debt.paidAmount, 0);
  const totalRemaining = totalDebt - totalPaid;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Debt Tracker</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-2">Total Debt</p>
              <p className="text-3xl font-bold text-red-600">${totalDebt.toFixed(2)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-2">Total Paid</p>
              <p className="text-3xl font-bold text-green-600">${totalPaid.toFixed(2)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-2">Remaining</p>
              <p className="text-3xl font-bold text-orange-600">${totalRemaining.toFixed(2)}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Debt Form */}
          <Card>
            <CardHeader>
              <CardTitle>Add New Debt</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="debtName">Debt Name</Label>
                <Input
                  id="debtName"
                  placeholder="Credit Card, Student Loan, etc."
                  value={debtName}
                  onChange={(e) => setDebtName(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="totalAmount">Total Amount</Label>
                <Input
                  id="totalAmount"
                  type="number"
                  placeholder="5000"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="weeklyPayment">Weekly Payment</Label>
                <Input
                  id="weeklyPayment"
                  type="number"
                  placeholder="100"
                  value={weeklyPayment}
                  onChange={(e) => setWeeklyPayment(e.target.value)}
                  className="mt-2"
                />
              </div>
              <Button onClick={handleAddDebt} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Debt
              </Button>
            </CardContent>
          </Card>

          {/* Make Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Make Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="selectDebt">Select Debt</Label>
                <select
                  id="selectDebt"
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md"
                  value={selectedDebt || ''}
                  onChange={(e) => setSelectedDebt(e.target.value)}
                >
                  <option value="">Choose a debt...</option>
                  {debts.map((debt) => (
                    <option key={debt.id} value={debt.id}>
                      {debt.name} - ${(debt.totalAmount - debt.paidAmount).toFixed(2)} remaining
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="paymentAmount">Payment Amount</Label>
                <Input
                  id="paymentAmount"
                  type="number"
                  placeholder="100"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="mt-2"
                  disabled={!selectedDebt}
                />
              </div>
              <Button onClick={handleMakePayment} className="w-full" disabled={!selectedDebt || !paymentAmount}>
                <CreditCard className="h-4 w-4 mr-2" />
                Make Payment
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Debts List */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Your Debts</CardTitle>
          </CardHeader>
          <CardContent>
            {debts.length === 0 ? (
              <div className="text-center py-12">
                <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No debts tracked yet. Add your first debt to get started!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {debts.map((debt) => {
                  const progress = (debt.paidAmount / debt.totalAmount) * 100;
                  const remaining = debt.totalAmount - debt.paidAmount;
                  return (
                    <div key={debt.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">{debt.name}</h3>
                          <p className="text-sm text-gray-600">Weekly Payment: ${debt.weeklyPayment.toFixed(2)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Remaining</p>
                          <p className="text-xl font-bold text-red-600">${remaining.toFixed(2)}</p>
                        </div>
                      </div>
                      <Progress value={progress} className="mb-2" />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Paid: ${debt.paidAmount.toFixed(2)}</span>
                        <span>{progress.toFixed(1)}% Complete</span>
                        <span>Total: ${debt.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
