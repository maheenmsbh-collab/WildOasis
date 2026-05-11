"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CopyIcon, Trash2Icon, Edit2Icon, MoreVertical, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { deleteCabin, copyCabin, editCabin } from "@/services/cabinApi";
import CabinsDialogueBox from "./CabinsDialogueBox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";
import { CabinsEditForm } from "./CabinsEditForm";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSearchParams } from "react-router-dom";
import { Cabin } from "@/types/cabins-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type SortOption =
  | "name-asc"
  | "name-desc"
  | "price-low"
  | "price-high"
  | "capacity-low"
  | "capacity-high";

export function CabinsTable({
  cabins,
  isLoading,
}: {
  cabins: Cabin[];
  isLoading?: boolean; // ✅ optional loading state from parent query
}) {
  const [editingCabin, setEditingCabin] = useState<Cabin | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [copyingId, setCopyingId] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOption, setSortOption] = useState<SortOption>("name-asc");

  const filterBy = searchParams.get("filter") || "all";

  const filteredCabins = useMemo(() => {
    return cabins.filter((cabin) => {
      if (filterBy === "with-discount") return (cabin.discount ?? 0) > 0;
      if (filterBy === "no-discount") return (cabin.discount ?? 0) === 0;
      return true;
    });
  }, [cabins, filterBy]);

  const handleFilter = (value: string) => {
    searchParams.set("filter", value);
    setSearchParams(searchParams);
  };

  const sortedCabins = useMemo(() => {
    const sorted = [...filteredCabins];
    switch (sortOption) {
      case "name-asc":
        return sorted.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));
      case "name-desc":
        return sorted.sort((a, b) => (b.name ?? "").localeCompare(a.name ?? ""));
      case "price-low":
        return sorted.sort((a, b) => (a.regularPrice ?? 0) - (b.regularPrice ?? 0));
      case "price-high":
        return sorted.sort((a, b) => (b.regularPrice ?? 0) - (a.regularPrice ?? 0));
      case "capacity-low":
        return sorted.sort((a, b) => (a.maxCapacity ?? 0) - (b.maxCapacity ?? 0));
      case "capacity-high":
        return sorted.sort((a, b) => (b.maxCapacity ?? 0) - (a.maxCapacity ?? 0));
      default:
        return sorted;
    }
  }, [filteredCabins, sortOption]);

  // Mutations
  const deleteMutation = useMutation({
    mutationFn: deleteCabin,
    onSuccess: () => {
      toast.success("Cabin deleted");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      setDeletingId(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setDeletingId(null);
    },
  });

  const copyMutation = useMutation({
    mutationFn: copyCabin,
    onSuccess: () => {
      toast.success("Cabin copied");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      setCopyingId(null);
    },
    onError: (err) => {
      toast.error(err.message);
      setCopyingId(null);
    },
  });

  const editMutation = useMutation({
    mutationFn: (data: Cabin) => editCabin(editingCabin!.id, data),
    onSuccess: () => {
      toast.success("Cabin updated successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      setIsDialogOpen(false);
      setEditingCabin(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const handleDelete = (id: number) => {
    setDeletingId(id);
    deleteMutation.mutate(id);
  };

  const handleCopy = (cabin: Cabin) => {
    setCopyingId(cabin.id);
    copyMutation.mutate(cabin);
  };

  const handleEditOpen = (cabin: Cabin) => {
    setEditingCabin(cabin);
    setIsDialogOpen(true);
  };

  const handleEditClose = () => {
    setEditingCabin(null);
    setIsDialogOpen(false);
  };

  const handleEditSubmit = (data: Cabin) => {
    editMutation.mutate(data);

  };
      console.log("handleEditSubmit",handleEditSubmit)
  

  return (
    <div className="flex flex-col gap-8">
     
      <Card className="border rounded-lg shadow-sm p-4 sticky top-0 z-10 bg-background">
        <div className="flex justify-between items-center gap-6 flex-wrap">
          <Tabs value={filterBy} onValueChange={handleFilter}>
            <TabsList className="bg-muted p-1 rounded-lg">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="with-discount">With Discount</TabsTrigger>
              <TabsTrigger value="no-discount">Without Discount</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <Select
              value={sortOption}
              onValueChange={(value) => setSortOption(value as SortOption)}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sort cabins" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A–Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z–A)</SelectItem>
                <SelectItem value="price-low">Price (Low → High)</SelectItem>
                <SelectItem value="price-high">Price (High → Low)</SelectItem>
                <SelectItem value="capacity-low">Capacity (Low → High)</SelectItem>
                <SelectItem value="capacity-high">Capacity (High → Low)</SelectItem>
              </SelectContent>
            </Select>

            <CabinsDialogueBox />
          </div>
        </div>
      </Card>

   
      <Card className="border rounded-lg shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Cabins List</CardTitle>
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
                    <TableHead className="w-[100px]">Image</TableHead>
                    <TableHead>Cabin</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {sortedCabins.length > 0 ? (
                    sortedCabins.map((cabin) => (
                      <TableRow
                        key={cabin.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell>
                          <img
                            src={cabin.image ?? undefined}
                            alt={cabin.name ?? "Cabin Image"}
                            className="rounded-md object-cover w-20 h-16 border"
                          />
                        </TableCell>
                        <TableCell className="font-medium">{cabin.name}</TableCell>
                        <TableCell>{cabin.maxCapacity}</TableCell>
                        <TableCell>
                          <Badge variant="outline">${cabin.regularPrice}</Badge>
                        </TableCell>
                        <TableCell>
                          {cabin.discount ? (
                            <Badge variant="secondary">${cabin.discount}</Badge>
                          ) : (
                            <Badge variant="outline">—</Badge>
                          )}
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-muted-foreground">
                          {cabin.description}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-5 w-5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => handleCopy(cabin)}
                                disabled={copyingId === cabin.id}
                              >
                                <CopyIcon className="mr-2 h-4 w-4" /> Copy
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={() => handleEditOpen(cabin)}
                              >
                                <Edit2Icon className="mr-2 h-4 w-4" /> Edit
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={() => handleDelete(cabin.id)}
                                className="text-red-600"
                                disabled={deletingId === cabin.id}
                              >
                                <Trash2Icon className="mr-2 h-4 w-4" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                        No cabins found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </div>
        </CardContent>
      </Card>

      {editingCabin && (
        <Dialog open={isDialogOpen} onOpenChange={handleEditClose}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <h3 className="text-lg font-semibold">Edit Cabin</h3>
              <DialogDescription>
                Update the details of this cabin
              </DialogDescription>
            </DialogHeader>

            <CabinsEditForm cabin={editingCabin} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
