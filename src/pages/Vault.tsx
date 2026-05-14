import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Key, Globe, EyeOff, Eye, User, Copy, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { toast } from "sonner";

const credentialsData = [
  { id: 1, name: "Aditi Sharma", type: "Admin Account", username: "Su123", url: "https://stayvista-hub.com/login", assignedSquad: "All" },
  { id: 2, name: "Vaibhav Pawar", type: "Butler Account", username: "vaibhav123", url: "https://stayvista-hub.com/login", assignedSquad: "Nashik" },
  { id: 3, name: "Rahul Kapoor", type: "Butler Account", username: "rahul123", url: "https://stayvista-hub.com/login", assignedSquad: "Goa" },
  { id: 4, name: "Amit Sharma", type: "Butler Account", username: "amit123", url: "https://stayvista-hub.com/login", assignedSquad: "Lonavala" },
  { id: 5, name: "Priya Raj", type: "Butler Account", username: "priya123", url: "https://stayvista-hub.com/login", assignedSquad: "Alibaug" },
];

export default function Vault() {
  const [showPassword, setShowPassword] = useState<Record<number, boolean>>({});

  const togglePassword = (id: number) => {
    setShowPassword(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Credentials Vault</h2>
          <p className="text-muted-foreground mt-1">Secure directory for system, OTA, and property logins.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              <Plus className="mr-2 h-4 w-4" /> Add Credential
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-bold text-xl">New Login Credential</DialogTitle>
              <DialogDescription>
                Store a new secure login for the squad.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 mt-2">
              <div className="space-y-2">
                <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Service Name</Label>
                <Input placeholder="e.g. Agoda Host" className="bg-background" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Category</Label>
                  <Select>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ota">OTA Portal</SelectItem>
                      <SelectItem value="property">Property WiFi/Access</SelectItem>
                      <SelectItem value="internal">Internal System</SelectItem>
                      <SelectItem value="vendor">Vendor/Partner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Squad Access</Label>
                  <Select>
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Squad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Squads</SelectItem>
                      <SelectItem value="nashik">Nashik</SelectItem>
                      <SelectItem value="goa">Goa</SelectItem>
                      <SelectItem value="lonavala">Lonavala</SelectItem>
                      <SelectItem value="pune">Pune</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">URL (Optional)</Label>
                <Input placeholder="https://" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Username / Email</Label>
                <Input placeholder="Username..." className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label className="uppercase text-[10px] tracking-wider text-muted-foreground">Password</Label>
                <Input type="password" placeholder="••••••••" className="bg-background" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline">Cancel</Button>
              <Button onClick={() => toast.success("Credential added safely")} className="bg-primary text-primary-foreground">Save Securely</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search services..." className="pl-9 bg-background/50 border-primary/20 backdrop-blur-sm" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-background/50 border-primary/20">
            <SelectValue placeholder="Filter Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="ota">OTA Portals</SelectItem>
            <SelectItem value="property">Property Logins</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card className="luxury-panel w-full overflow-hidden border-t-4 border-t-accent">
        <CardHeader className="border-b border-border/50 bg-muted/20 p-6">
          <div className="flex justify-between items-center">
            <CardTitle className="font-bold text-xl tracking-normal flex items-center gap-2">
              <Lock className="w-5 h-5 text-accent" /> Active Credentials
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-auto">
          <div className="w-full max-w-full overflow-x-auto">
            <Table className="whitespace-nowrap w-full">
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Service Name</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Category</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Squad Access</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground">Username</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground text-center">Password</TableHead>
                  <TableHead className="font-semibold text-[10px] tracking-wider uppercase text-muted-foreground w-[100px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {credentialsData.map((cred) => (
                  <TableRow key={cred.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium text-sm">
                      <div className="flex flex-col">
                        <span className="text-foreground">{cred.name}</span>
                        {cred.url !== '-' && (
                          <a href={cred.url} target="_blank" rel="noreferrer" className="text-[10px] text-muted-foreground flex items-center gap-1 hover:text-primary transition-colors mt-0.5">
                            <Globe className="h-3 w-3" /> {new URL(cred.url).hostname}
                          </a>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] uppercase font-normal">{cred.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px] uppercase font-normal">{cred.assignedSquad}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 group cursor-pointer" onClick={() => copyToClipboard(cred.username)} title="Copy Username">
                        <User className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs font-mono">{cred.username}</span>
                        <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground" />
                      </div>
                    </TableCell>
                    <TableCell className="text-center align-middle">
                       <div className="flex items-center justify-center gap-2 w-[120px] mx-auto">
                        <code className="text-xs font-mono bg-muted/50 px-2 py-1 rounded w-full text-center">
                          {showPassword[cred.id] ? "p@ssW0rd" : "••••••••"}
                        </code>
                       </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => togglePassword(cred.id)} title={showPassword[cred.id] ? "Hide Password" : "Show Password"}>
                          {showPassword[cred.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => copyToClipboard("p@ssW0rd")} title="Copy Password">
                          <Copy className="h-4 w-4" />
                        </Button>
                       </div>
                    </TableCell>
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
