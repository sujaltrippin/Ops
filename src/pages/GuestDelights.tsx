import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Calendar } from "lucide-react";

// Mock data
const delightsData = [
  { id: 1, guest: 'Mr. & Mrs. Kapoor', property: 'Villa Oceana', butler: 'Rahul K.', category: 'Anniversary', status: 'pending', date: '2023-11-05' },
  { id: 2, guest: 'Sharma Family', property: 'Sol Estate', butler: 'Amit S.', category: 'Kids Welcome', status: 'completed', date: '2023-11-04' },
  { id: 3, guest: 'Dr. Mehta', property: 'Mountain View', butler: 'Priya R.', category: 'Birthday', status: 'completed', date: '2023-11-02' },
];

export default function GuestDelights() {
  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Guest Delights</h2>
          <p className="text-muted-foreground mt-1 tracking-wide">Manage special moments and personalized experiences.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="uppercase tracking-widest text-xs h-10 px-6">
              Log New Delight
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] luxury-glass border-none">
            <DialogHeader>
              <DialogTitle className="font-bold text-2xl">New Guest Delight</DialogTitle>
              <DialogDescription>
                Record a personalized guest experience to keep our standard of excellence high.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="guest" className="uppercase text-[10px] tracking-wider text-muted-foreground">Guest Name</Label>
                <Input id="guest" placeholder="e.g. Mr. & Mrs. Kapoor" className="bg-background/50 h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="property" className="uppercase text-[10px] tracking-wider text-muted-foreground">Property</Label>
                <Input id="property" placeholder="e.g. Villa Oceana" className="bg-background/50 h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category" className="uppercase text-[10px] tracking-wider text-muted-foreground">Category</Label>
                <Input id="category" placeholder="e.g. Anniversary" className="bg-background/50 h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes" className="uppercase text-[10px] tracking-wider text-muted-foreground">Notes / Comments</Label>
                <Input id="notes" placeholder="Details of the setup" className="bg-background/50 h-10" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button type="submit" onClick={() => toast.success("Delight logged successfully! The management team has been notified.")} className="uppercase tracking-widest text-xs w-full">
                Save & Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        <Card className="luxury-panel">
          <CardContent className="p-6">
            <h3 className="tracking-widest uppercase text-[10px] font-semibold text-muted-foreground">This Month</h3>
            <div className="text-4xl font-bold text-foreground mt-2">48</div>
          </CardContent>
        </Card>
        <Card className="luxury-panel">
          <CardContent className="p-6">
            <h3 className="tracking-widest uppercase text-[10px] font-semibold text-muted-foreground">Completed</h3>
            <div className="text-4xl font-bold text-foreground mt-2">36</div>
          </CardContent>
        </Card>
        <Card className="luxury-panel">
          <CardContent className="p-6">
            <h3 className="tracking-widest uppercase text-[10px] font-semibold text-muted-foreground">Pending</h3>
            <div className="text-4xl font-bold text-foreground mt-2">12</div>
          </CardContent>
        </Card>
        <Card className="luxury-panel bg-primary text-primary-foreground">
          <CardContent className="p-6 relative z-10">
            <h3 className="tracking-widest uppercase text-[10px] font-semibold text-accent">Completion %</h3>
            <div className="text-4xl font-bold mt-2 text-white">75%</div>
          </CardContent>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full"></div>
        </Card>
      </div>

      <Card className="luxury-panel flex flex-col border-t-4 border-t-primary">
        <CardHeader className="border-b border-border/50 bg-muted/20 p-6 flex flex-row items-center justify-between shrink-0">
          <div>
            <CardTitle className="font-bold text-xl tracking-normal">Recent Entries</CardTitle>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Filter: All Properties</span>
        </CardHeader>
        <CardContent className="p-0 flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-muted/50 sticky top-0">
              <TableRow>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Guest</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Property</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Butler</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Category</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Date</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {delightsData.map((d) => (
                <TableRow key={d.id} className="hover:bg-secondary/20">
                  <TableCell className="font-medium">{d.guest}</TableCell>
                  <TableCell>{d.property}</TableCell>
                  <TableCell>{d.butler}</TableCell>
                  <TableCell>{d.category}</TableCell>
                  <TableCell className="text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      {new Date(d.date).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={d.status === 'completed' ? 'default' : 'secondary'} className="uppercase tracking-wider text-[10px]">
                      {d.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
