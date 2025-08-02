
'use client'

import {
  Users,
  CreditCard,
  ArrowUpRight,
  PlusCircle,
  IndianRupee,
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

export default function DashboardPage() {
  const { groups, transactions } = useAppStore();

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
          value="₹3,50,000"
          icon={IndianRupee}
          description="+20.1% from last month"
        />
        <StatCard
          title="Total Expenses"
          value="₹1,50,234"
          icon={CreditCard}
          description="+18.1% from last month"
        />
        <StatCard
          title="You're Owed"
          value="₹19,550"
          icon={ArrowUpRight}
          description="Across 3 groups"
        />
        <StatCard
          title="You Owe"
          value="₹7,420"
          icon={ArrowUpRight}
          description="Across 2 groups"
        />
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
            <ExpenseChart />
        </div>
        <div className="space-y-4">
            <RecentTransactions transactions={transactions.slice(0, 5)} />
            <GroupsOverview groups={groups.slice(0, 3)} />
        </div>
      </div>
    </>
  );
}

function GroupsOverview({ groups }: { groups: ReturnType<typeof useAppStore>['groups'] }) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Groups</CardTitle>
                    <CardDescription>A quick look at your active groups.</CardDescription>
                </div>
                <Link href="/dashboard/groups">
                    <Button variant="outline" size="sm">View All</Button>
                </Link>
            </CardHeader>
            <CardContent className="grid gap-4">
                {groups.map(group => (
                    <GroupItem key={group.name} {...group} />
                ))}
            </CardContent>
        </Card>
    )
}

function GroupItem({ name, members, image, ...props }: { name: string, members: number, image: string, 'data-ai-hint': string }) {
    return (
        <div className="flex items-center gap-4">
            <Image
                src={image}
                alt={name}
                width={40}
                height={40}
                className="rounded-full"
                {...props}
            />
            <div className="grid gap-1">
                <p className="text-sm font-medium leading-none">{name}</p>
                <p className="text-sm text-muted-foreground">{members} members</p>
            </div>
        </div>
    )
}
