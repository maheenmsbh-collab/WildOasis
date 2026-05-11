"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { eachDayOfInterval, format, isSameDay, subDays } from "date-fns";
import { TotalBookingTypes } from "@/types/stats-types";

interface SalesChartProps {
  numOfDays: number;
  recentBookings: TotalBookingTypes[];
}

const chartConfig = {
  totalSales: { label: "Total Sales", color: "#f43f5e" }, 
  extrasSales: { label: "Extras Sales", color: "#3b82f6" }, 
} satisfies ChartConfig;

export function SalesChart({ numOfDays, recentBookings }: SalesChartProps) {

  const dates = eachDayOfInterval({
    start: subDays(new Date(), numOfDays - 1),
    end: new Date(),
  });

 
  const salesData = dates.map((date) => ({
    label: format(date, "MMM dd"),
    totalSales: recentBookings
      .filter((b) => isSameDay(new Date(b.created_at), date))
      .reduce((acc, cur) => acc + (cur.totalPrice || 0), 0),
    extrasSales: recentBookings
      .filter((b) => isSameDay(new Date(b.created_at), date))
      .reduce((acc, cur) => acc + (cur.extrasPrice || 0), 0),
  }));

  const totalSalesSum = salesData.reduce(
    (acc, cur) => acc + cur.totalSales + cur.extrasSales,
    0
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Overview</CardTitle>
        <CardDescription>
          Showing total sales for the last {numOfDays} days
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={salesData}
              margin={{ left: -20, right: 12 }}
              accessibilityLayer
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(val) => val.slice(0, 3)}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            
              <Area
                dataKey="extrasSales"
                type="natural"
                fill="#3b82f6"
                fillOpacity={0.4}
                stroke="#3b82f6"
                stackId="a"
              />
          
              <Area
                dataKey="totalSales"
                type="natural"
                fill="#f43f5e"
                fillOpacity={0.4}
                stroke="#f43f5e"
                stackId="a"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>

      <div className="p-4 text-sm text-muted-foreground">
        Total Sales: ${totalSalesSum.toLocaleString()}
      </div>
    </Card>
  );
}
