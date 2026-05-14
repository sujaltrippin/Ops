import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Image as ImageIcon, CheckCircle2, Clock, Plus, Upload, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";
import { ScrollArea } from "@/components/ui/scroll-area";

const utilizationRecords = [
  {
    id: 1,
    date: '24-Mar-2026',
    butler_name: 'Vaibhav Pawar',
    villa_name: 'Avu villa',
    booking_id: 'Villa setup',
    booking_type: 'Non Booking',
    squad: 'Nashik',
    arrival_selfie: 'Yes',
    guest_welcome: '',
    table_layout: '',
    guest_delight: 'Yes',
    pets_delight: '',
    kids_delight: '',
    standard_delight: '',
    exit_selfie: '',
    feedback_rating: '',
    seven_star: '',
    review_channel: '',
    ota_booking: ''
  },
  {
    id: 2,
    date: '25-Mar-2026',
    butler_name: 'Vaibhav Pawar',
    villa_name: 'New villa grape county setup',
    booking_id: 'grape county villa setup',
    booking_type: 'Non Booking',
    squad: 'Nashik',
    arrival_selfie: 'Yes',
    guest_welcome: '',
    table_layout: '',
    guest_delight: 'Yes',
    pets_delight: '',
    kids_delight: '',
    standard_delight: '',
    exit_selfie: '',
    feedback_rating: '',
    seven_star: '',
    review_channel: '',
    ota_booking: ''
  }
];

export default function DailyTasks() {
  const { user } = useAuthStore();
  
  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Daily Utilization Tasks</h2>
          <p className="text-muted-foreground mt-1 tracking-wide">Monitor operational routines, geolocation, and proof of setup.</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="uppercase tracking-widest text-xs h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" /> Log Checklist
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px] bg-card border-border p-0 overflow-hidden flex flex-col h-[90vh]">
            <DialogHeader className="p-6 border-b border-border shrink-0">
              <DialogTitle className="font-bold text-2xl">Utilization Checklist</DialogTitle>
              <DialogDescription>
                Complete standard operations checks for the assigned property and booking.
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-auto p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Timestamp</Label>
                  <Input type="text" disabled value={new Date().toLocaleString()} className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Your Name</Label>
                  <Input type="text" disabled value={user?.full_name} className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Your Squad</Label>
                  <Select>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Select Squad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nashik">Nashik</SelectItem>
                      <SelectItem value="goa">Goa</SelectItem>
                      <SelectItem value="alibaug">Alibaug</SelectItem>
                      <SelectItem value="lonavala">Lonavala</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Booking Date</Label>
                  <Input type="date" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Booking ID</Label>
                  <Input placeholder="e.g. BKG-84920 or 'Setup'" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Villa Name</Label>
                  <Input placeholder="e.g. Avu villa" className="bg-background" />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Booking Type</Label>
                  <Select>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="booking">Regular Booking</SelectItem>
                      <SelectItem value="non_booking">Non Booking</SelectItem>
                      <SelectItem value="owner">Owner Stay</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4 border-t border-border pt-4">
                <h4 className="font-bold text-lg text-primary">Checklist & Evidence Verification</h4>
                
                {[
                  { id: 'arrival_selfie', label: 'Arrival Selfie at Villa (w/ time stamp)' },
                  { id: 'guest_welcome', label: 'Guest Welcome Photo' },
                  { id: 'table_layout', label: 'Table Layout - Breakfast/Lunch/Dinner' },
                  { id: 'guest_delight', label: 'Guest Delight (Low / Zero Cost)' },
                  { id: 'pets_delight', label: 'Pets Delight' },
                  { id: 'kids_delight', label: 'Kids Delight' },
                  { id: 'standard_delight', label: 'Standard Delight' },
                  { id: 'experiences', label: 'Experiences (Sit-down Dinner / BBQ / Decor etc)' },
                  { id: 'exit_selfie', label: 'Exit Selfie at Villa (w/ time stamp)' },
                ].map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-muted/30 p-4 rounded-xl border border-border">
                    <div className="space-y-1">
                       <Label className="text-sm font-medium">{item.label}</Label>
                       <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Select status & context</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                       <Select>
                         <SelectTrigger className="w-[120px] bg-background">
                           <SelectValue placeholder="Status" />
                         </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="yes">Yes</SelectItem>
                           <SelectItem value="no">No</SelectItem>
                           <SelectItem value="na">N/A</SelectItem>
                         </SelectContent>
                       </Select>
                       <Button variant="outline" size="icon" className="shrink-0 h-10 w-10 relative group" title="Upload Photo">
                         <Upload className="h-4 w-4" />
                       </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-border pt-4 pb-4">
                <h4 className="font-bold text-lg text-primary">Feedback & Notes</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">StayVista Feedback Rating</Label>
                    <Input placeholder="e.g. 5/5" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">7 Star Performance</Label>
                    <Select>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Review on Channel</Label>
                    <Select>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select Channel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="google">Google</SelectItem>
                        <SelectItem value="airbnb">Airbnb</SelectItem>
                        <SelectItem value="mmt">MakeMyTrip</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">OTA Booking</Label>
                    <Select>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="yes">Yes</SelectItem>
                        <SelectItem value="no">No</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2 flex-1 mt-4">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Notes / Comments</Label>
                  <Textarea placeholder="Any additional comments..." className="bg-background min-h-[100px] resize-none" />
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-border mt-auto shrink-0 bg-background">
               <Button onClick={() => toast.success("Utilization Checklist submitted successfully.")} className="w-full h-12 uppercase tracking-widest text-xs">
                 Submit Review
               </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="luxury-panel flex flex-col border-t-4 border-t-primary w-full overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 p-6 flex flex-row items-center justify-between shrink-0">
          <div>
            <CardTitle className="font-bold text-xl tracking-normal">Recent Checklist Submissions</CardTitle>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Live Data</span>
        </CardHeader>
        <CardContent className="p-0 overflow-auto">
          <div className="w-full max-w-full overflow-x-auto relative">
            <Table className="whitespace-nowrap w-full">
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground bg-muted/50 sticky left-0 z-10 w-[120px]">Date</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground bg-muted/50 sticky left-[120px] z-10 w-[150px]">Butler Name</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground min-w-[200px]">Villa Name</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground min-w-[150px]">Booking ID</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Booking Type</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Squad</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Arrival Selfie</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Guest Welcome</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Table Layout</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Guest Delight</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Exit Selfie</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {utilizationRecords.map((record) => (
                  <TableRow key={record.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium text-xs bg-background sticky left-0 z-10 shadow-[1px_0_0_0_hsl(var(--border))]">{record.date}</TableCell>
                    <TableCell className="font-medium text-xs bg-background sticky left-[120px] z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] border-r border-border/50">{record.butler_name}</TableCell>
                    <TableCell className="text-xs">{record.villa_name}</TableCell>
                    <TableCell className="text-xs">{record.booking_id}</TableCell>
                    <TableCell className="text-xs"><Badge variant="outline" className="text-[10px] uppercase font-normal">{record.booking_type}</Badge></TableCell>
                    <TableCell className="text-xs">{record.squad}</TableCell>
                    <TableCell className="text-center">{record.arrival_selfie === 'Yes' ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <span className="text-muted-foreground/30">-</span>}</TableCell>
                    <TableCell className="text-center">{record.guest_welcome === 'Yes' ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <span className="text-muted-foreground/30">-</span>}</TableCell>
                    <TableCell className="text-center">{record.table_layout === 'Yes' ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <span className="text-muted-foreground/30">-</span>}</TableCell>
                    <TableCell className="text-center">{record.guest_delight === 'Yes' ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <span className="text-muted-foreground/30">-</span>}</TableCell>
                    <TableCell className="text-center">{record.exit_selfie === 'Yes' ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <span className="text-muted-foreground/30">-</span>}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
