
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RadialBarChart, RadialBar, Legend, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { FileDown } from "lucide-react"

const categoryData = [
  { name: "Groceries", value: 32000, fill: "var(--color-chart-1)" },
  { name: "Utilities", value: 24000, fill: "var(--color-chart-2)" },
  { name: "Dining", value: 24000, fill: "var(--color-chart-3)" },
  { name: "Transportation", value: 16000, fill: "var(--color-chart-4)" },
  { name: "Entertainment", value: 22240, fill: "var(--color-chart-5)" },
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
                        <RadialBarChart 
                            data={categoryData} 
                            innerRadius="30%" 
                            outerRadius="80%" 
                            startAngle={180}
                            endAngle={0}
                        >
                            <Tooltip 
                                cursor={{ strokeDasharray: '6 6' }}
                                content={({ payload }) => {
                                    if(payload && payload.length > 0) {
                                        const { name, value, fill } = payload[0].payload;
                                        return (
                                            <div className="p-2 bg-background border rounded-lg shadow-lg">
                                                <p style={{ color: fill }}>{name}</p>
                                                <p className="font-bold">₹{value.toLocaleString()}</p>
                                            </div>
                                        )
                                    }
                                    return null;
                                }}
                            />
                             <RadialBar
                                minAngle={15}
                                dataKey='value'
                                background
                                cornerRadius={10}
                            />
                            <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
                        </RadialBarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    )
}
