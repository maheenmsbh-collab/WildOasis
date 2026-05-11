"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Briefcase, CalendarCheck, BarChart3 } from "lucide-react";

interface StatsProps {
  stats: {
    bookings: number | string;
    sales: number | string;
    checkIns: number | string;
    occupancyRate: number;
  };
}

export default function Stats({ stats }: StatsProps) {
  const statsArr = [
    {
      title: "Bookings",
      value: stats.bookings,
      icon: <Briefcase className="w-8 h-8 text-blue-400" />,
      bg: "bg-blue-500/10",
    },
    {
      title: "Sales",
      value: typeof stats.sales === "number" ? `$${stats.sales}` : stats.sales,
      icon: <DollarSign className="w-8 h-8 text-green-400" />,
      bg: "bg-green-500/10",
    },
    {
      title: "Check-ins",
      value: stats.checkIns,
      icon: <CalendarCheck className="w-8 h-8 text-purple-400" />,
      bg: "bg-purple-500/10",
    },
    {
      title: "Occupancy Rate",
      value: `${stats.occupancyRate}%`,
      icon: <BarChart3 className="w-8 h-8 text-orange-400" />,
      bg: "bg-orange-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4 bg-background text-foreground">
      {statsArr.map((stat, i) => (
        <Card
          key={i}
          className="flex flex-col items-center justify-center p-6 rounded-2xl shadow-md bg-card border border-border "
        >
          <CardHeader className="flex items-center justify-center gap-4">
            <div className={`p-4 rounded-full ${stat.bg}`}>{stat.icon}</div>
          </CardHeader>
          <CardContent className="text-center">
            <CardTitle className="text-muted-foreground text-sm mb-1">
              {stat.title}
            </CardTitle>
            <p className="text-2xl font-semibold">{stat.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
