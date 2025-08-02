
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { FileDown } from "lucide-react"

const categoryData = [
  { name: "Groceries", value: 400, fill: "var(--color-chart-1)" },
  { name: "Utilities", value: 300, fill: "var(--color-chart-2)" },
  { name: "Dining", value: 300, fill: "var(--color-chart-3)" },
  { name: "Transportation", value: 200, fill: "var(--color-chart-4)" },
  { name: "Entertainment", value: 278, fill: "var(--color-chart-5)" },
]

const chartConfig = {
    value: {
        label: "Value",
    },
    groceries: {
        label: "Groceries",
        color: "hsl(var(--chart-1))",
    },
    utilities: {
        label: "Utilities",
        color: "hsl(var(--chart-2))",
    },
    dining: {
        label: "Dining",
        color: "hsl(var(--chart-3))",
    },
    transportation: {
        label: "Transportation",
        color: "hsl(var(--chart-4))",
    },
    entertainment: {
        label: "Entertainment",
        color: "hsl(var(--chart-5))",
    },
}

export default function ReportsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Reports & Analysis</h1>
                    <p className="text-muted-foreground">Visualize your spending habits and financial health.</p>
                </div>
                <Button variant="outline">
                    <FileDown className="mr-2 h-4 w-4" /> Export Report
                </Button>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Spending by Category</CardTitle>
                    <CardDescription>A breakdown of your expenses for the current month.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <ChartTooltip
                                    cursor={{fill: 'hsl(var(--muted))'}}
                                    content={<ChartTooltipContent />}
                                />
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={120}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} name={entry.name.toLowerCase()} />
                                    ))}
                                </Pie>
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    )
}
