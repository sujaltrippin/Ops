import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Users, Plus, X, FileText } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

// Mock Data
const initialHuddlesData = [
  { id: 1, title: 'Advanced Wine Pairing & Service', date: '2026-10-24', time: '11:00 AM', status: 'upcoming', attendees: 0, total: 42, formPoints: ['Key takeaway from the pairing session?', 'Feedback on the wine selections?'] },
  { id: 2, title: 'Guest Conflict Resolution', date: '2026-10-10', time: '02:00 PM', status: 'completed', attendees: 38, total: 42, formPoints: [] },
];

const mockButlers = [
  { id: 1, name: 'Rahul M.', squad: 'Alpha', attendance: 'present' },
  { id: 2, name: 'Suresh K.', squad: 'Alpha', attendance: 'pending' },
  { id: 3, name: 'Anita Rao', squad: 'Beta', attendance: 'present' },
  { id: 4, name: 'Vikram Malhotra', squad: 'Beta', attendance: 'absent' },
];

export default function ButlerHuddles() {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin' || user?.role === 'supervisor';
  const isButler = user?.role === 'butler';
  
  const [huddles, setHuddles] = useState(initialHuddlesData);
  const [selectedHuddle, setSelectedHuddle] = useState<any>(null);
  const [attendanceData, setAttendanceData] = useState(mockButlers);
  
  // New huddle state
  const [newHuddleTitle, setNewHuddleTitle] = useState('');
  const [newHuddleDate, setNewHuddleDate] = useState('');
  const [newHuddleTime, setNewHuddleTime] = useState('');
  const [newHuddlePoints, setNewHuddlePoints] = useState<string[]>([]);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  // Butler form state
  const [butlerFormAnswers, setButlerFormAnswers] = useState<Record<number, string>>({});
  const [isButlerFormOpen, setIsButlerFormOpen] = useState(false);
  
  const handleMarkAttendance = (id: number, status: string) => {
    setAttendanceData(prev => prev.map(b => b.id === id ? { ...b, attendance: status } : b));
    toast.success("Attendance updated");
  };

  const addPoint = () => {
    setNewHuddlePoints([...newHuddlePoints, '']);
  };

  const updatePoint = (index: number, value: string) => {
    const updated = [...newHuddlePoints];
    updated[index] = value;
    setNewHuddlePoints(updated);
  };

  const removePoint = (index: number) => {
    setNewHuddlePoints(newHuddlePoints.filter((_, i) => i !== index));
  };

  const handleSchedule = () => {
    if (!newHuddleTitle || !newHuddleDate) {
      toast.error("Please fill in required fields");
      return;
    }
    
    const newHuddle = {
      id: huddles.length + 1,
      title: newHuddleTitle,
      date: newHuddleDate,
      time: newHuddleTime,
      status: 'upcoming',
      attendees: 0,
      total: 42,
      formPoints: newHuddlePoints.filter(p => p.trim() !== '')
    };
    
    setHuddles([newHuddle, ...huddles]);
    setIsScheduleOpen(false);
    toast.success("Meeting scheduled! Notifications sent to butlers.");
    
    // Reset form
    setNewHuddleTitle('');
    setNewHuddleDate('');
    setNewHuddleTime('');
    setNewHuddlePoints([]);
  };

  const handleButlerSubmit = () => {
    toast.success("Feedback submitted successfully!");
    setIsButlerFormOpen(false);
    setButlerFormAnswers({});
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Butler Huddles</h2>
          <p className="text-muted-foreground mt-1 tracking-wide">Schedule training sessions and manage squad attendance.</p>
        </div>
        
        {isAdmin && (
          <Dialog open={isScheduleOpen} onOpenChange={setIsScheduleOpen}>
            <DialogTrigger asChild>
              <Button className="uppercase tracking-widest text-xs h-10 px-6 bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" /> Schedule Meeting
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border max-h-[85vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-bold text-2xl">Schedule Huddle</DialogTitle>
                <DialogDescription>
                  Plan a new training or alignment meeting for the butlers.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="uppercase text-[10px] tracking-wider text-muted-foreground">Meeting Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g. Advanced Wine Pairing" 
                    className="bg-background h-10" 
                    value={newHuddleTitle}
                    onChange={(e) => setNewHuddleTitle(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="uppercase text-[10px] tracking-wider text-muted-foreground">Date</Label>
                    <Input 
                      id="date" 
                      type="date" 
                      className="bg-background h-10" 
                      value={newHuddleDate}
                      onChange={(e) => setNewHuddleDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="uppercase text-[10px] tracking-wider text-muted-foreground">Time</Label>
                    <Input 
                      id="time" 
                      type="time" 
                      className="bg-background h-10" 
                      value={newHuddleTime}
                      onChange={(e) => setNewHuddleTime(e.target.value)}
                    />
                  </div>
                </div>
                
                {/* Form Points Section */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Feedback Form Points</Label>
                    <Button variant="outline" size="sm" onClick={addPoint} type="button" className="h-6 text-[10px] px-2 rounded">
                      <Plus className="h-3 w-3 mr-1" /> Add Point
                    </Button>
                  </div>
                  {newHuddlePoints.map((point, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <Input
                        placeholder={`Question ${idx + 1}...`}
                        value={point}
                        onChange={(e) => updatePoint(idx, e.target.value)}
                        className="h-8 text-xs bg-background"
                      />
                      <Button variant="ghost" size="icon" onClick={() => removePoint(idx)} type="button" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  {newHuddlePoints.length === 0 && (
                    <p className="text-xs text-muted-foreground italic text-center py-2">No form points required for this huddle.</p>
                  )}
                </div>

              </div>
              <div className="flex justify-end gap-3 mt-4">
                <Button type="button" onClick={handleSchedule} className="uppercase tracking-widest text-xs w-full bg-primary text-primary-foreground">
                  Schedule
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        <Card className="luxury-panel p-6 flex flex-col justify-center h-[160px]">
           <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2 font-semibold">Avg Attendance</div>
           <div className="text-5xl font-bold text-foreground">92%</div>
           <div className="text-[10px] text-emerald-600 mt-2 font-bold uppercase tracking-widest">Target: 95%</div>
        </Card>
        <Card className="luxury-panel bg-primary p-6 text-primary-foreground h-[160px] flex flex-col justify-center overflow-hidden relative">
           <div className="relative z-10">
             <div className="text-[10px] text-accent font-bold uppercase tracking-widest mb-2">Next Huddle</div>
             <div className="text-2xl font-bold leading-tight text-white mb-1">{huddles[0]?.date ? new Date(huddles[0].date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'None'}</div>
             <div className="text-xs font-medium text-white/80 line-clamp-1">{huddles[0]?.title || 'No upcoming huddles'}</div>
           </div>
           <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/5 rounded-full pointer-events-none"></div>
        </Card>
      </div>

      <Card className="luxury-panel flex flex-col border-t-4 border-t-primary">
        <CardHeader className="border-b border-border/50 bg-muted/20 p-6 flex flex-row items-center justify-between shrink-0">
          <CardTitle className="font-bold text-xl tracking-normal">Huddles Directory</CardTitle>
        </CardHeader>
        <CardContent className="p-0 flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-muted/50 sticky top-0">
              <TableRow>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Topic</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Date & Time</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Attendance</TableHead>
                <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Status</TableHead>
                {isAdmin && <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-right">Actions</TableHead>}
                {isButler && <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-right">Feedback Form</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {huddles.map((huddle) => (
                <TableRow key={huddle.id} className="hover:bg-secondary/50 transition-colors">
                  <TableCell className="font-medium text-sm">{huddle.title}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    <div className="flex flex-col">
                      <span>{new Date(huddle.date).toLocaleDateString()}</span>
                      <span>{huddle.time}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs">
                    {huddle.status === 'completed' ? (
                      <span className="font-medium text-foreground">{huddle.attendees} / {huddle.total}</span>
                    ) : (
                      <span className="text-muted-foreground italic">Pending</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={huddle.status === 'completed' ? 'default' : 'secondary'} className="uppercase tracking-wider text-[10px]">
                      {huddle.status}
                    </Badge>
                  </TableCell>
                  
                  {isAdmin && (
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="h-8 text-[10px] uppercase tracking-widest bg-background" onClick={() => setSelectedHuddle(huddle)}>
                            <Users className="h-3 w-3 mr-2" /> Mark Attendance
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[500px] bg-card border-border max-h-[80vh] flex flex-col">
                          <DialogHeader>
                            <DialogTitle className="font-bold text-xl">Attendance: {huddle.title}</DialogTitle>
                            <DialogDescription>
                              Mark attendance for the butlers in this huddle.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="flex-1 overflow-auto py-4">
                            <Table>
                              <TableHeader className="bg-secondary">
                                <TableRow>
                                  <TableHead className="text-[10px] uppercase text-muted-foreground">Butler Name</TableHead>
                                  <TableHead className="text-[10px] uppercase text-muted-foreground">Squad</TableHead>
                                  <TableHead className="text-[10px] uppercase text-muted-foreground text-right">Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {attendanceData.map((butler) => (
                                  <TableRow key={butler.id}>
                                    <TableCell className="text-sm font-medium">{butler.name}</TableCell>
                                    <TableCell className="text-xs text-muted-foreground">{butler.squad}</TableCell>
                                    <TableCell className="text-right flex justify-end gap-2">
                                      <Button 
                                        size="sm" 
                                        variant={butler.attendance === 'present' ? 'default' : 'outline'}
                                        onClick={() => handleMarkAttendance(butler.id, 'present')}
                                        className={`h-7 px-2 text-[10px] uppercase ${butler.attendance === 'present' ? 'bg-green-600 hover:bg-green-700 text-white border-green-600' : ''}`}
                                      >
                                        Present
                                      </Button>
                                      <Button 
                                        size="sm" 
                                        variant={butler.attendance === 'absent' ? 'default' : 'outline'}
                                        onClick={() => handleMarkAttendance(butler.id, 'absent')}
                                        className={`h-7 px-2 text-[10px] uppercase ${butler.attendance === 'absent' ? 'bg-red-600 hover:bg-red-700 text-white border-red-600' : ''}`}
                                      >
                                        Absent
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  )}

                  {isButler && (
                    <TableCell className="text-right">
                      {huddle.formPoints && huddle.formPoints.length > 0 ? (
                        <Dialog open={isButlerFormOpen && selectedHuddle?.id === huddle.id} onOpenChange={(open) => { setIsButlerFormOpen(open); if(open) setSelectedHuddle(huddle); }}>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8 text-[10px] uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90">
                              <FileText className="h-3 w-3 mr-2" /> Fill Form
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[425px] bg-card border-border max-h-[85vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="font-bold text-2xl">Huddle Feedback</DialogTitle>
                              <DialogDescription>
                                {huddle.title}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="py-4 space-y-4">
                              {huddle.formPoints.map((point: string, idx: number) => (
                                <div key={idx} className="space-y-2">
                                  <Label className="text-sm font-medium text-foreground">{point}</Label>
                                  <Input 
                                    className="bg-background h-10" 
                                    placeholder="Your answer..."
                                    value={butlerFormAnswers[idx] || ''}
                                    onChange={(e) => setButlerFormAnswers({...butlerFormAnswers, [idx]: e.target.value})}
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="flex justify-end gap-3 mt-4">
                              <Button type="button" onClick={handleButlerSubmit} className="uppercase tracking-widest text-xs w-full bg-primary text-primary-foreground">
                                Submit Feedback
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <span className="text-[10px] uppercase text-muted-foreground tracking-widest">No Form Required</span>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
