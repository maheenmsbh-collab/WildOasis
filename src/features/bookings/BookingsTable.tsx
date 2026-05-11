"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, MoreVertical } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DeleteBookings } from "@/services/BookingsApi";
import { useUpdateBooking } from "@/hooks/useUpdateBookings";
import ApplyPagination, { PaginationType } from "@/layout/ApplyPagination";
import { Booking } from "@/types/bookings-types";

interface Props {
  bookings: Booking[];
  pagination: PaginationType;
  isLoading?: boolean;
}

export default function BookingsTable({ bookings, pagination, isLoading }: Props) {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const { updateBookingStatus, isUpdating } = useUpdateBooking();

  const filterBy = searchParams.get("status") || "all";
  const sortOption = searchParams.get("sortBy") || "startDate-asc";

  const filtersOptions = [
    { label: "All", value: "all" },
    { label: "Checked In", value: "checked-in" },
    { label: "Checked Out", value: "checked-out" },
    { label: "Unconfirmed", value: "unconfirmed" },
  ];

  const sortOptions = [
    { label: "Amount (High → Low)", value: "cabinPrice-desc" },
    { label: "Amount (Low → High)", value: "cabinPrice-asc" },
    { label: "Date (Old → New)", value: "startDate-asc" },
    { label: "Date (New → Old)", value: "startDate-desc" },
  ];

  const handleFilter = (value: string) => {
    searchParams.set("status", value);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  };

  const handleSort = (value: string) => {
    searchParams.set("sortBy", value);
    searchParams.set("page", "1");
    setSearchParams(searchParams);
  };

  const deleteMutation = useMutation({
    mutationFn: DeleteBookings,
    onSuccess: () => {
      toast.success("Booking deleted");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
    onError: (err) => toast.error(err.message),
  });

  const handleDelete = (id: number) => deleteMutation.mutate(id);

  const renderActionOption = (status: string, id: number) => {
    if (status === "unconfirmed") {
      return (
        <DropdownMenuItem
          disabled={isUpdating}
          onClick={() => updateBookingStatus({ id, currentStatus: status })}
        >
          Check In
        </DropdownMenuItem>
      );
    }
    if (status === "checked-in") {
      return (
        <DropdownMenuItem
          disabled={isUpdating}
          onClick={() => updateBookingStatus({ id, currentStatus: status })}
        >
          Check Out
        </DropdownMenuItem>
      );
    }
    return null;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "unconfirmed":
        return "text-blue-600 font-semibold";
      case "checked-in":
        return "text-green-600 font-semibold";
      case "checked-out":
        return "text-red-600 font-semibold";
      default:
        return "text-gray-600";
    }
  };

  const formatLongDate = (d?: string | null) =>
    d
      ? new Date(d).toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "2-digit",
          year: "numeric",
        })
      : "-";

  return (
    <div className="flex flex-col gap-8">
   
      <Card className="border rounded-lg shadow-sm p-4 sticky top-0 z-10 bg-background">
        <div className="flex justify-between items-center gap-6 flex-wrap">
        
          <Tabs value={filterBy} onValueChange={handleFilter}>
            <TabsList className="bg-muted p-1 rounded-lg">
              {filtersOptions.map((f) => (
                <TabsTrigger key={f.value} value={f.value}>
                  {f.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

   
          <div className="flex items-center gap-3">
            <Select value={sortOption} onValueChange={handleSort}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sort Bookings" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

  
      <Card className="border rounded-lg shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Bookings List</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border overflow-hidden relative min-h-[150px]">
            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Cabin</TableHead>
                    <TableHead>Guest</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {bookings.length > 0 ? (
                    bookings.map((b) => {
                      const start = b.startDate ? new Date(b.startDate) : null;
                      const end = b.endDate ? new Date(b.endDate) : null;
                      const nights =
                        start && end
                          ? Math.round(
                              (end.getTime() - start.getTime()) /
                                (1000 * 60 * 60 * 24)
                            )
                          : 0;
                      return (
                        <TableRow
                          key={b.id}
                          className="hover:bg-muted/30 transition-colors"
                        >
                          <TableCell>{b.cabins?.name ?? "-"}</TableCell>
                          <TableCell>{b.guests?.fullName ?? "-"}</TableCell>
                          <TableCell>
                            {nights} night{nights !== 1 ? "s" : ""} <br />
                            {formatLongDate(b.startDate)} →{" "}
                            {formatLongDate(b.endDate)}
                          </TableCell>
                          <TableCell className={getStatusColor(b.status)}>
                            {b.status}
                          </TableCell>
                          <TableCell>${b.totalPrice}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-5 w-5" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                {renderActionOption(b.status, b.id)}
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={() => handleDelete(b.id)}
                                >
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="text-center py-10 text-muted-foreground"
                      >
                        No bookings found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>

        <ApplyPagination pagination={pagination} />
      </Card>
    </div>
  );
}
