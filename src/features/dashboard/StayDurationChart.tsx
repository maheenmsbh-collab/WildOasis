"use client";

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { StayTypes } from "@/types/stats-types";
import { differenceInDays } from "date-fns";

const COLORS = ["#f97316", "#eab308", "#22c55e", "#14b8a6", "#3b82f6", "#a855f7"];

interface DurationData {
  duration: string;
  value: number;
  fill: string;
}

const startData: DurationData[] = [
  { duration: "1 night", value: 0, fill: COLORS[0] },
  { duration: "2 nights", value: 0, fill: COLORS[1] },
  { duration: "3 nights", value: 0, fill: COLORS[2] },
  { duration: "4–5 nights", value: 0, fill: COLORS[3] },
  { duration: "6–7 nights", value: 0, fill: COLORS[4] },
  { duration: "8–14 nights", value: 0, fill: COLORS[5] },
];

function incArrayValue(arr: DurationData[], field: string): DurationData[] {
  return arr.map((obj) =>
    obj.duration === field ? { ...obj, value: obj.value + 1 } : obj
  );
}

function prepareData(startData: DurationData[], stays: StayTypes[], numDays: number) {
  let updatedData = stays
    .filter((stay) => stay.startDate && stay.endDate)
    .reduce<DurationData[]>((arr, stay) => {
      const nights = differenceInDays(new Date(stay.endDate!), new Date(stay.startDate));

      if (nights === 1) return incArrayValue(arr, "1 night");
      if (nights === 2) return incArrayValue(arr, "2 nights");
      if (nights === 3) return incArrayValue(arr, "3 nights");
      if (nights >= 4 && nights <= 5) return incArrayValue(arr, "4–5 nights");
      if (nights >= 6 && nights <= 7) return incArrayValue(arr, "6–7 nights");
      if (nights >= 8 && nights <= 14) return incArrayValue(arr, "8–14 nights");

      return arr;
    }, startData);

  // ✅ Hide "8–14 nights" if viewing 7-day filter
  if (numDays === 7) {
    updatedData = updatedData.filter((item) => item.duration !== "8–14 nights");
  }

  return updatedData.filter((obj) => obj.value > 0);
}

export default function StayDurationChart({
  stays = [],
  numDays,
}: {
  stays?: StayTypes[];
  numDays: number;
}) {
  const durationData = prepareData(startData, stays, numDays);
  const total = durationData.reduce((acc, cur) => acc + cur.value, 0);

  return (
    <Card className="w-full h-[400px]">
      <CardHeader>
        <CardTitle className="text-xl">Stay duration summary</CardTitle>
        <CardDescription>Distribution of guest stay lengths</CardDescription>
      </CardHeader>

      <CardContent className="flex items-center justify-between">
     
        <div className="w-1/2 h-[220px]">
          {durationData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={durationData}
                  dataKey="value"
                  nameKey="duration"
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="85%"
                  paddingAngle={4}
                >
                  {durationData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.fill || COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value}`, `${name}`]}
                  contentStyle={{
                    backgroundColor: "white",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted-foreground text-sm mt-12 text-center">
              No stay data available
            </p>
          )}
        </div>

       
        <div className="flex flex-col gap-2 pr-6">
          {durationData.map((item) => (
            <div key={item.duration} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-sm font-medium text-muted-foreground">
                {item.duration} : {item.value}
              </span>
            </div>
          ))}
          {total > 0 && (
            <p className="text-xs text-muted-foreground mt-2">
              Total stays: {total}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
