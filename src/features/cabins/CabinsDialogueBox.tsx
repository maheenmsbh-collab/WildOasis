import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useState } from "react";
import { CabinsForm } from "./CabinsForm";

function AddCabinDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button>Add Cabin</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Cabin</DialogTitle>
          <DialogDescription>Enter cabins detils here</DialogDescription>
        </DialogHeader>

        <CabinsForm onOpenChange={setOpen} />
      </DialogContent>
    </Dialog>
  );
}

export default AddCabinDialog;
