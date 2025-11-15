import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2 } from 'lucide-react';

interface Bill {
  id: string;
  name: string;
  amount: number;
}

export default function Budget() {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(0);
  const [billName, setBillName] = useState('');
  const [billAmount, setBillAmount] = useState('');
  const [bills, setBills] = useState<Bill[]>([]);

  const handleAddBill = () => {
    if (billName && billAmount) {
      setBills([...bills, { id: Date.now().toString(), name: billName, amount: parseFloat(billAmount) }]);
      setBillName('');
      setBillAmount('');
    }
  };

  const handleDeleteBill = (id: string) => {
    setBills(bills.filter(bill => bill.id !== id));
  };

  const totalBills = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const remainingBalance = monthlyIncome - totalBills;
  const canPay = bills.filter(bill => bill.amount <= remainingBalance);
  const cannotPay = bills.filter(bill => bill.amount > remainingBalance);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Budget Calculator</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Income & Bill Input */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Income</CardTitle>
              </CardHeader>
              <CardContent>
                <Label htmlFor="income">Enter Your Monthly Income</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="5000"
                  value={monthlyIncome || ''}
                  onChange={(e) => setMonthlyIncome(parseFloat(e.target.value) || 0)}
                  className="mt-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Add Bills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="billName">Bill Name</Label>
                  <Input
                    id="billName"
                    placeholder="Rent, Utilities, etc."
                    value={billName}
                    onChange={(e) => setBillName(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="billAmount">Amount</Label>
                  <Input
                    id="billAmount"
                    type="number"
                    placeholder="1200"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <Button onClick={handleAddBill} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Bill
                </Button>
              </CardContent>
            </Card>

            {/* Remaining Balance */}
            <Card className={remainingBalance >= 0 ? 'bg-green-50' : 'bg-red-50'}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Remaining Balance</p>
                  <p className={`text-4xl font-bold ${remainingBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${remainingBalance.toFixed(2)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bills Lists */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">Can Pay ({canPay.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {canPay.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No bills yet</p>
                ) : (
                  <div className="space-y-2">
                    {canPay.map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{bill.name}</p>
                          <p className="text-sm text-gray-600">${bill.amount.toFixed(2)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBill(bill.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Cannot Pay ({cannotPay.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {cannotPay.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">All bills can be paid!</p>
                ) : (
                  <div className="space-y-2">
                    {cannotPay.map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{bill.name}</p>
                          <p className="text-sm text-gray-600">${bill.amount.toFixed(2)}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBill(bill.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
