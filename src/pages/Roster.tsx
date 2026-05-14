import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Phone, Mail, Award, CheckCircle2, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const butlersData = [
  { id: 1, name: "Vaibhav Pawar", email: "vaibhav@stayvista.com", phone: "+91 98765 43210", squad: "Nashik", title: "Senior Butler", properties: ["Avu Villa", "Grape County"], status: "Active", metrics: { rating: 4.8, completed: 156 } },
  { id: 2, name: "Rahul Kapoor", email: "rahul.k@stayvista.com", phone: "+91 87654 32109", squad: "Goa", title: "Butler", properties: ["Villa Oceana", "Casa Blanca"], status: "Active", metrics: { rating: 4.6, completed: 92 } },
  { id: 3, name: "Amit Sharma", email: "amit.s@stayvista.com", phone: "+91 76543 21098", squad: "Lonavala", title: "Lead Butler", properties: ["Sol Estate"], status: "On Leave", metrics: { rating: 4.9, completed: 310 } },
  { id: 4, name: "Priya Raj", email: "priya.r@stayvista.com", phone: "+91 65432 10987", squad: "Alibaug", title: "Butler", properties: ["Sea Breeze", "Mountain View"], status: "Active", metrics: { rating: 4.5, completed: 45 } },
  { id: 5, name: "Sachin Tendulkar", email: "sachin@stayvista.com", phone: "+91 54321 09876", squad: "Nashik", title: "Trainee", properties: ["Avu Villa"], status: "Active", metrics: { rating: 4.0, completed: 12 } },
];

export default function Roster() {
  return (
    <div className="flex flex-col gap-8 w-full animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Butler Directory</h2>
          <p className="text-muted-foreground mt-1">Manage roster, view assignments, and performance metrics.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search butlers by name or email..." className="pl-9 bg-background/50 border-primary/20 backdrop-blur-sm" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-background/50 border-primary/20 shrink-0">
            <SelectValue placeholder="Filter Squad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Squads</SelectItem>
            <SelectItem value="nashik">Nashik</SelectItem>
            <SelectItem value="goa">Goa</SelectItem>
            <SelectItem value="lonavala">Lonavala</SelectItem>
            <SelectItem value="alibaug">Alibaug</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {butlersData.map((butler) => (
          <Card key={butler.id} className="luxury-panel overflow-hidden border-t-2 border-t-primary group">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16 border-2 border-primary/20 shadow-sm relative">
                  <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(butler.name)}&background=EAE6FF&color=635BFF&size=128`} />
                  <AvatarFallback><User className="h-6 w-6 text-primary/50" /></AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg truncate pr-2">{butler.name}</h3>
                    <Badge variant={butler.status === 'Active' ? 'default' : 'secondary'} className="text-[9px] uppercase tracking-wider shrink-0 mt-1">
                      {butler.status}
                    </Badge>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-accent font-semibold flex items-center gap-1 mt-0.5">
                     <Award className="h-3 w-3" /> {butler.title}
                  </p>
                  
                  <div className="mt-4 space-y-2 text-sm text-foreground/80">
                    <div className="flex items-center gap-2 group-hover:text-foreground transition-colors">
                      <Mail className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="truncate text-xs">{butler.email}</span>
                    </div>
                    <div className="flex items-center gap-2 group-hover:text-foreground transition-colors">
                      <Phone className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="text-xs">{butler.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-5 border-t border-border/50 grid grid-cols-2 gap-4">
                <div className="col-span-2">
                   <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">Assigned Properties</p>
                   <div className="flex flex-wrap gap-1.5">
                     {butler.properties.map((prop, idx) => (
                       <Badge key={idx} variant="outline" className="text-[10px] bg-background/50 border-primary/10 text-muted-foreground">
                         <MapPin className="h-3 w-3 mr-1 opacity-70" /> {prop}
                       </Badge>
                     ))}
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
