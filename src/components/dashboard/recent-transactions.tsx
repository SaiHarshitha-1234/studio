import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const transactions = [
    { description: "Grocery Shopping", category: "Groceries", amount: -75.6, date: "2024-05-27" },
    { description: "Monthly Rent", category: "Rent", amount: -1200.0, date: "2024-05-25" },
    { description: "Dinner with friends", category: "Dining", amount: -54.2, date: "2024-05-24" },
    { description: "Movie Tickets", category: "Entertainment", amount: -32.0, date: "2024-05-23" },
    { description: "Gas Bill", category: "Utilities", amount: -88.5, date: "2024-05-22" },
]

export function RecentTransactions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your last 5 recorded transactions.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead className="hidden sm:table-cell">Category</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {transactions.map((tx) => (
                            <TableRow key={tx.description}>
                                <TableCell>
                                    <div className="font-medium">{tx.description}</div>
                                    <div className="text-xs text-muted-foreground md:hidden">{tx.date}</div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    <Badge variant="outline">{tx.category}</Badge>
                                </TableCell>
                                <TableCell className="text-right font-medium">{`$${tx.amount.toFixed(2)}`}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
