
'use client'

import {
  Users,
  CreditCard,
  ArrowUpRight,
  PlusCircle,
  IndianRupee,
  HandCoins,
  UserPlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/dashboard/stat-card';
import { ExpenseChart } from '@/components/dashboard/expense-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { AddTransactionDialog } from '@/components/dashboard/add-transaction-dialog';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { useAppStore } from '@/hooks/use-app-store';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  const { groups, transactions, debtsOwedByYou, debtsOwedToYou } = useAppStore();
  const totalExpenses = transactions.reduce((acc, tx) => acc + Math.abs(tx.amount), 0);
  const totalBudget = 350000; // Placeholder value

  const totalOwedByYou = debtsOwedByYou.reduce((acc, debt) => acc + debt.amount, 0);
  const totalOwedToYou = debtsOwedToYou.reduce((acc, debt) => acc + debt.amount, 0);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-headline tracking-tight">Dashboard</h1>
        <AddTransactionDialog>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Transaction
          </Button>
        </AddTransactionDialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Total Budget"
          value={`₹${totalBudget.toLocaleString()}`}
          icon={IndianRupee}
          description="+20.1% from last month"
        />
        <StatCard
          title="Total Expenses"
          value={`₹${totalExpenses.toLocaleString()}`}
          icon={CreditCard}
          description="+18.1% from last month"
        />
        <StatCard
          title="You're Owed"
          value={`₹${totalOwedToYou.toLocaleString()}`}
          icon={ArrowUpRight}
          description={`Across ${debtsOwedToYou.length} people`}
        />
        <StatCard
          title="You Owe"
          value={`₹${totalOwedByYou.toLocaleString()}`}
          icon={ArrowUpRight}
          description={`Across ${debtsOwedByYou.length} people`}
        />
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <ExpenseChart />
        </div>
        <div className="flex flex-col gap-4">
          <QuickActions />
          <RecentTransactions transactions={transactions.slice(0, 5)} />
        </div>
      </div>

      <div className="mt-4 md:mt-0">
        <GroupsOverview groups={groups.slice(0, 4)} />
      </div>
    </>
  );
}

function QuickActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link href="/dashboard/settle">
                    <Button variant="outline" className="w-full">
                        <HandCoins className="mr-2 h-4 w-4" /> Settle Debt
                    </Button>
                </Link>
                <Link href="/dashboard/groups">
                     <Button variant="outline" className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" /> Create Group
                    </Button>
                </Link>
                <Link href="/dashboard/groups">
                     <Button variant="outline" className="w-full">
                        <UserPlus className="mr-2 h-4 w-4" /> Join Group
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
}


function GroupsOverview({ groups }: { groups: ReturnType<typeof useAppStore>['groups'] }) {
    return (
        <Card className="col-span-1 lg:col-span-3">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Active Groups</CardTitle>
                    <CardDescription>An overview of your groups' spending and progress.</CardDescription>
                </div>
                <Link href="/dashboard/groups">
                    <Button variant="outline" size="sm">View All Groups</Button>
                </Link>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {groups.map(group => (
                    <GroupItem key={group.name} {...group} />
                ))}
            </CardContent>
        </Card>
    )
}

function GroupItem({ name, members, image, expenses, ...props }: { name: string, members: number, image: string, expenses: number, 'data-ai-hint': string }) {
    // Dummy data for budget and progress
    const budget = expenses * 1.5 + 50000;
    const expenseAmount = expenses;
    const progress = Math.min((expenseAmount / budget) * 100, 100);

    return (
        <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors">
            <Image
                src={image}
                alt={name}
                width={48}
                height={48}
                className="rounded-lg"
                {...props}
            />
            <div className="grid gap-1 flex-1">
                <div className='flex justify-between items-start'>
                    <div>
                        <p className="text-sm font-semibold leading-none">{name}</p>
                        <p className="text-xs text-muted-foreground">{members} members</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm font-bold">₹{expenseAmount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Budget: ₹{budget.toLocaleString()}</p>
                    </div>
                </div>
                <Progress value={progress} className="h-2 mt-1" />
            </div>
        </div>
    )
}
