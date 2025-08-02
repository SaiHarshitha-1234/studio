
"use client"

import { useState, useEffect } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
}

const data = [
  { name: "Jan", total: 1860 },
  { name: "Feb", total: 3050 },
  { name: "Mar", total: 2370 },
  { name: "Apr", total: 730 },
  { name: "May", total: 2090 },
  { name: "Jun", total: 2140 },
  { name: "Jul", total: 2840 },
  { name: "Aug", total: 1950 },
  { name: "Sep", total: 3210 },
  { name: "Oct", total: 2430 },
  { name: "Nov", total: 3670 },
  { name: "Dec", total: 4120 },
]

export function ExpenseChart() {
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        setChartData(
            [
                { name: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "May", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
                { name: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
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
                    <BarChart accessibilityLayer data={chartData}>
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
                            tickFormatter={(value) => `$${value}`}
                        />
                        <ChartTooltip
                            cursor={{ fill: 'hsl(var(--muted))' }}
                            content={<ChartTooltipContent />}
                        />
                        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
