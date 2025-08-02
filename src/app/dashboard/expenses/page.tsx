import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AddTransactionDialog } from "@/components/dashboard/add-transaction-dialog"
import { PlusCircle, File, ListFilter } from "lucide-react"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const allTransactions = [
    { description: "Grocery Shopping", category: "Groceries", group: "Apartment Bills", amount: -75.6, date: "2024-05-27" },
    { description: "Monthly Rent", category: "Rent", group: "Apartment Bills", amount: -1200.0, date: "2024-05-25" },
    { description: "Dinner with friends", category: "Dining", group: "Trip to Bali", amount: -54.2, date: "2024-05-24" },
    { description: "Movie Tickets", category: "Entertainment", group: "Personal", amount: -32.0, date: "2024-05-23" },
    { description: "Gas Bill", category: "Utilities", group: "Apartment Bills", amount: -88.5, date: "2024-05-22" },
    { description: "Flight Tickets", category: "Travel", group: "Trip to Bali", amount: -450.0, date: "2024-05-20" },
    { description: "Coffee", category: "Dining", group: "Personal", amount: -4.5, date: "2024-05-19" },
    { description: "New Backpack", category: "Shopping", group: "Trip to Bali", amount: -120.0, date: "2024-05-18" },
]

export default function ExpensesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                    <CardTitle>Expenses</CardTitle>
                    <CardDescription>Manage and track all your transactions.</CardDescription>
                </div>
                <div className="flex items-center gap-2 mt-4 md:mt-0">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 gap-1">
                            <ListFilter className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Filter
                            </span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem checked>
                            All
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Groceries</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Utilities</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button size="sm" variant="outline" className="h-8 gap-1">
                        <File className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Export
                        </span>
                    </Button>
                    <AddTransactionDialog>
                        <Button size="sm" className="h-8 gap-1">
                            <PlusCircle className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Add Transaction
                            </span>
                        </Button>
                    </AddTransactionDialog>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead className="hidden lg:table-cell">Category</TableHead>
                            <TableHead className="hidden md:table-cell">Group</TableHead>
                            <TableHead className="hidden sm:table-cell">Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {allTransactions.map((tx) => (
                            <TableRow key={tx.description}>
                                <TableCell>
                                    <div className="font-medium">{tx.description}</div>
                                </TableCell>
                                <TableCell className="hidden lg:table-cell">
                                    <Badge variant="secondary">{tx.category}</Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
                                    <Badge variant="outline">{tx.group}</Badge>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">{tx.date}</TableCell>
                                <TableCell className="text-right font-medium">{`$${tx.amount.toFixed(2)}`}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
            <CardFooter>
                <div className="text-xs text-muted-foreground">
                    Showing <strong>1-8</strong> of <strong>{allTransactions.length}</strong> transactions
                </div>
            </CardFooter>
        </Card>
    );
}
