
"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const chartConfig = {
  total: {
    label: "Total",
    color: "hsl(var(--primary))",
  },
}

export function ExpenseChart() {
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        // This avoids hydration errors by ensuring Math.random() is only called on the client
        setChartData(
            [
                { name: "Jan", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Feb", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Mar", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Apr", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "May", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Jun", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Jul", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Aug", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Sep", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Oct", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Nov", total: Math.floor(Math.random() * 40000) + 10000 },
                { name: "Dec", total: Math.floor(Math.random() * 40000) + 10000 },
            ]
        );
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Expense Trends</CardTitle>
                <CardDescription>Your spending overview for the last 12 months.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <ChartContainer config={chartConfig} className="h-[350px] w-full">
                    <LineChart
                        accessibilityLayer
                        data={chartData}
                        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                    >
                        <CartesianGrid vertical={false} strokeDasharray="3 3" />
                        <XAxis
                            dataKey="name"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `₹${value / 1000}k`}
                        />
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3' }}
                            content={<ChartTooltipContent
                                formatter={(value) => `₹${(value as number).toLocaleString()}`}
                            />}
                        />
                        <Line
                            type="monotone"
                            dataKey="total"
                            stroke="hsl(var(--primary))"
                            strokeWidth={2}
                            dot={{
                                r: 4,
                                fill: "hsl(var(--primary))",
                                stroke: "hsl(var(--background))",
                                strokeWidth: 2,
                            }}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
