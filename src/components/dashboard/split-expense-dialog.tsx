
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAppStore } from '@/hooks/use-app-store';
import type { Group } from '@/hooks/use-app-store';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

type SplitType = 'equally' | 'custom';

export function SplitExpenseDialog({ children, group: initialGroup }: { children: React.ReactNode, group: Group }) {
  const [description, setDescription] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [splitType, setSplitType] = useState<SplitType>('equally');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [customAmounts, setCustomAmounts] = useState<Record<string, number>>({});
  const { toast } = useToast();
  const { splitExpense, addNotification, user, groups } = useAppStore();

  const group = groups.find(g => g.name === initialGroup.name) || initialGroup;


  const handleCustomAmountChange = (memberId: string, value: string) => {
    const amount = parseFloat(value) || 0;
    setCustomAmounts(prev => ({ ...prev, [memberId]: amount }));
  };

  const validateCustomSplit = () => {
    const sum = Object.values(customAmounts).reduce((acc, val) => acc + val, 0);
    return Math.abs(sum - parseFloat(totalAmount)) < 0.01;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!description || !totalAmount) {
        toast({ title: "Validation Error", description: "Please fill out description and amount.", variant: "destructive" });
        return;
    }
    
    if (splitType === 'custom' && !validateCustomSplit()) {
        toast({ title: "Validation Error", description: "Custom amounts do not add up to the total amount.", variant: "destructive" });
        return;
    }

    if (!user) {
        toast({ title: "Error", description: "You must be logged in to split an expense.", variant: "destructive" });
        return;
    }

    splitExpense(group.name, {
      description,
      totalAmount: parseFloat(totalAmount),
      paidBy: user.email,
      splitType,
      customAmounts: splitType === 'custom' ? customAmounts : {}
    });

    addNotification({
        id: Date.now().toString(),
        message: `New expense added in "${group.name}"`,
        read: false,
    });

    toast({ title: "Success!", description: "Your expense has been split." });
    
    // Reset form and close dialog
    setDescription('');
    setTotalAmount('');
    setSplitType('equally');
    setCustomAmounts({});
    setIsDialogOpen(false); 
  };

  const amountPerPerson = group.members.length > 0 ? (parseFloat(totalAmount) || 0) / group.members.length : 0;
  const customTotal = Object.values(customAmounts).reduce((acc, val) => acc + val, 0);
  const remainingAmount = (parseFloat(totalAmount) || 0) - customTotal;


  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Split Expense in {group.name}</DialogTitle>
            <DialogDescription>
              Add a new expense and split it among group members.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh] p-1">
            <div className="grid gap-6 py-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Dinner" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Total Amount (₹)</Label>
                <Input id="amount" type="number" placeholder="0.00" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} />
              </div>

              <RadioGroup value={splitType} onValueChange={(value) => setSplitType(value as SplitType)} className="grid grid-cols-2 gap-4">
                  <div>
                      <RadioGroupItem value="equally" id="equally" className="peer sr-only" />
                      <Label htmlFor="equally" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          Split Equally
                      </Label>
                  </div>
                   <div>
                      <RadioGroupItem value="custom" id="custom" className="peer sr-only" />
                      <Label htmlFor="custom" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          Custom Split
                      </Label>
                  </div>
              </RadioGroup>

              {splitType === 'equally' && (
                  <div className='text-center text-sm text-muted-foreground p-4 bg-muted/50 rounded-lg'>
                      Each person owes <span className='font-bold text-foreground'>₹{amountPerPerson.toFixed(2)}</span>
                  </div>
              )}

              {splitType === 'custom' && (
                  <div className='space-y-4'>
                      {group.members.map(member => (
                          <div key={member.id} className="grid grid-cols-3 items-center gap-2">
                              <Label htmlFor={`custom-amount-${member.id}`} className="truncate col-span-1">{member.name}</Label>
                              <Input
                                  id={`custom-amount-${member.id}`}
                                  type="number"
                                  placeholder="0.00"
                                  value={customAmounts[member.id] || ''}
                                  onChange={(e) => handleCustomAmountChange(member.id, e.target.value)}
                                  className="col-span-2"
                              />
                          </div>
                      ))}
                      <div className={cn(
                          "text-right text-sm font-medium",
                          remainingAmount !== 0 ? 'text-destructive' : 'text-green-600'
                      )}>
                          {remainingAmount.toFixed(2)} remaining
                      </div>
                  </div>
              )}
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4 pt-4 border-t">
            <Button type="submit">Split Expense</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

