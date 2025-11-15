import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, TrendingUp } from 'lucide-react';

interface SavingsEntry {
  id: string;
  amount: number;
  goal: string;
  notes: string;
  date: string;
}

export default function Savings() {
  const [amount, setAmount] = useState('');
  const [goal, setGoal] = useState('');
  const [notes, setNotes] = useState('');
  const [entries, setEntries] = useState<SavingsEntry[]>([]);

  const handleAddEntry = () => {
    if (amount && goal) {
      setEntries([
        ...entries,
        {
          id: Date.now().toString(),
          amount: parseFloat(amount),
          goal,
          notes,
          date: new Date().toLocaleDateString(),
        },
      ]);
      setAmount('');
      setGoal('');
      setNotes('');
    }
  };

  const totalSavings = entries.reduce((sum, entry) => sum + entry.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Savings Tracker</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Savings Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Add Weekly Savings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="50"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="goal">Savings Goal</Label>
                  <Input
                    id="goal"
                    placeholder="Emergency Fund, Vacation, etc."
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional details..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <Button onClick={handleAddEntry} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Savings
                </Button>
              </CardContent>
            </Card>

            {/* Total Savings */}
            <Card className="mt-6 bg-green-50">
              <CardContent className="pt-6">
                <div className="text-center">
                  <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Total Savings</p>
                  <p className="text-4xl font-bold text-green-600">${totalSavings.toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Savings Entries List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Savings History</CardTitle>
              </CardHeader>
              <CardContent>
                {entries.length === 0 ? (
                  <div className="text-center py-12">
                    <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No savings entries yet. Start tracking your savings!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {entries.map((entry) => (
                      <div key={entry.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{entry.goal}</h3>
                            <p className="text-sm text-gray-500">{entry.date}</p>
                          </div>
                          <span className="text-2xl font-bold text-green-600">${entry.amount.toFixed(2)}</span>
                        </div>
                        {entry.notes && (
                          <p className="text-sm text-gray-600 mt-2">{entry.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progress Chart Placeholder */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Savings Progress Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Chart visualization coming soon</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
