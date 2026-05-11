"use client";

import { StayTypes } from "@/types/stats-types";
import { TodayActivities } from "@/types/activities-types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useUpdateBooking } from "@/hooks/useUpdateBookings";


interface TodayCardProps {
  stays: StayTypes[];
}

export default function TodayCard({ stays }: TodayCardProps) {
  
  const { updateBookingStatus, isUpdating } = useUpdateBooking();

  
  const todayActivities: TodayActivities[] = stays
    .filter((s) => s.status === "unconfirmed" || s.status === "checked-in")
    .map((s) => ({
      id: s.id,
      status: s.status,
      numNights: Math.ceil(
        ((s.endDate ? new Date(s.endDate) : new Date()).getTime() -
          new Date(s.startDate).getTime()) /
          (1000 * 60 * 60 * 24)
      ),
      guests: s.guests,
    }));

  
  const getStatusClasses = (status: TodayActivities["status"]) => {
    switch (status) {
      case "unconfirmed":
        return "bg-green-100 text-green-700 dark:bg-green-300 dark:text-green-900";
      case "checked-in":
        return "bg-blue-100 text-blue-700 dark:bg-blue-300 dark:text-blue-900";
      default:
        return "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const getButtonTextColor = (status: TodayActivities["status"]) => {
    if (status === "unconfirmed") return "text-green-600 dark:text-green-400";
    if (status === "checked-in") return "text-red-600 dark:text-red-400";
    return "text-gray-500";
  };

  return (
    <Card className="h-[400px] w-full rounded-xl dark:bg-zinc-900 overflow-hidden">
      <CardHeader>
        <h2 className="text-xl font-bold">Today's Activity</h2>
      </CardHeader>

      <CardContent className="overflow-y-auto px-0 py-0 space-y-2">
        {todayActivities.length > 0 ? (
          todayActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800"
            >
              
              <div className="flex items-center gap-5">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
                    activity.status
                  )}`}
                >
                  {activity.status === "unconfirmed"
                    ? "ARRIVING"
                    : activity.status === "checked-in"
                    ? "DEPARTING"
                    : "COMPLETED"}
                </span>

                <img
                  src={activity.guests.countryFlag || "/placeholder-flag.png"}
                  alt={`${activity.guests.fullName}'s country flag`}
                  className="h-5 w-7 object-cover rounded-sm"
                />
                <span className="font-medium text-gray-800 dark:text-gray-100">
                  {activity.guests.fullName}
                </span>
              </div>

              
              <div className="flex items-center gap-6">
                <span className="text-gray-500">{activity.numNights} nights</span>
                {activity.status !== "checked-out" && (
                  <button
                    onClick={() =>
                      updateBookingStatus({
                        id: activity.id,
                        currentStatus: activity.status,
                      })
                    }
                    disabled={isUpdating}
                    className="bg-gray-200 dark:bg-zinc-700 hover:bg-gray-300 dark:hover:bg-zinc-600 text-xs font-semibold px-4 py-1.5 rounded-md w-27"
                  >
                    <span className={getButtonTextColor(activity.status)}>
                      {isUpdating
                        ? "Updating..."
                        : activity.status === "unconfirmed"
                        ? "CHECK IN"
                        : "CHECK OUT"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
            No activities today........
          </p>
        )}
      </CardContent>
    </Card>
  );
}
