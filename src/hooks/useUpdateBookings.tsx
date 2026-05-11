import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { updateBooking } from "@/services/BookingsApi"; 

export function useUpdateBooking() {
  const queryClient = useQueryClient();

  const { mutate: updateBookingStatus, isPending: isUpdating } = useMutation({
    mutationFn: updateBooking,

    onMutate: () => {
      toast.loading("Updating booking...", { id: "update-booking" });
    },

    onSuccess: (data) => {
      if (!data) {
        toast.error("Booking update failed. No data returned.", {
          id: "update-booking",
        });
        return;
      }

      toast.success(`Booking status updated to "${data.status}"`, {
        id: "update-booking",
      });


      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["today-activity"] });
    },

    onError: (error) => {
      toast.error(error.message || "Failed to update booking", {
        id: "update-booking",
      });
    },

    onSettled: () => {
      toast.dismiss("update-booking");
    },
  });

  return { updateBookingStatus, isUpdating };


}



