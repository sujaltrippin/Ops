import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/store/authStore";
import { MessageSquareHeart, Users, CheckSquare, GraduationCap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', delights: 4, tasks: 24 },
  { name: 'Tue', delights: 3, tasks: 18 },
  { name: 'Wed', delights: 5, tasks: 22 },
  { name: 'Thu', delights: 2, tasks: 20 },
  { name: 'Fri', delights: 6, tasks: 28 },
  { name: 'Sat', delights: 8, tasks: 32 },
  { name: 'Sun', delights: 7, tasks: 30 },
];

export default function Dashboard() {
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        <StatCard 
          title="Active Delights" 
          value="12" 
          trend="UP 4 FROM YESTERDAY" 
          trendColor="text-emerald-600"
        />
        <StatCard 
          title="Utilization Score" 
          value="94%" 
          trend="EFFICIENCY: PEAK" 
          trendColor="text-primary"
        />
        <StatCard 
          title="Pending Training" 
          value="08" 
          trend="HUDDLE IN 2 DAYS" 
          trendColor="text-accent"
        />
        <div className="luxury-panel bg-primary p-6 text-primary-foreground shadow-lg relative flex flex-col justify-center">
          <div className="relative z-10">
            <div className="text-[10px] text-primary-foreground/60 uppercase tracking-widest mb-1">Villa Status</div>
            <div className="text-2xl font-bold leading-tight text-white mb-1"><span className="text-accent">98</span> Luxury Villas</div>
            <div className="text-[10px] uppercase font-semibold text-emerald-400 tracking-wider">Fully Operational</div>
          </div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full"></div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12 flex-1">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <Card className="luxury-panel flex flex-col h-full">
            <CardHeader className="p-6 border-b border-border/50 flex flex-row justify-between items-center shrink-0 bg-muted/20">
              <CardTitle className="font-bold text-xl tracking-normal">Weekly Overview</CardTitle>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">All Properties</span>
            </CardHeader>
            <CardContent className="p-6 flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip 
                    cursor={{fill: 'hsl(var(--muted))'}}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="tasks" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="delights" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <Card className="luxury-panel p-6 border-t-4 border-t-accent">
            <h2 className="font-bold text-xl mb-6 text-foreground">Butler Leaderboard</h2>
            <div className="space-y-5">
              {[
                { rank: '01', name: 'Vikram Malhotra', pts: '980' },
                { rank: '02', name: 'Anita Rao', pts: '945' },
                { rank: '03', name: 'Rohan Deshmukh', pts: '910' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between pb-4 border-b border-border/50 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-accent">{item.rank}</span>
                    <span className="text-sm font-medium tracking-wide">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold text-foreground bg-muted px-2 py-1 rounded-md">
                    {item.pts} <span className="text-[8px] text-muted-foreground uppercase tracking-widest ml-1">PTS</span>
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border border-border rounded-lg text-[10px] font-semibold uppercase tracking-widest hover:bg-muted transition-colors text-foreground">View All Stats</button>
          </Card>

          <div className="luxury-panel bg-primary p-6 flex-1 flex flex-col">
            <div className="text-[10px] text-accent font-bold uppercase tracking-[0.2em] mb-4">Next Training Huddle</div>
            <div className="text-2xl font-bold text-white mb-4">Advanced Wine Pairing & Service</div>
            <div className="flex items-center gap-6 text-xs text-primary-foreground/70">
               <div className="flex flex-col gap-1">
                 <span className="text-[8px] uppercase tracking-widest font-semibold text-accent">Date</span>
                 <span className="font-medium text-white">Oct 24, 2026</span>
               </div>
               <div className="flex flex-col gap-1">
                 <span className="text-[8px] uppercase tracking-widest font-semibold text-accent">Time</span>
                 <span className="font-medium text-white">11:00 AM IST</span>
               </div>
            </div>
            <div className="mt-auto pt-6">
              <div className="p-4 bg-primary-foreground/10 rounded-lg border border-primary-foreground/20 backdrop-blur-sm">
                <div className="flex justify-between text-[10px] mb-2 uppercase font-bold text-white tracking-wider">
                  <span>Pre-Reading Progress</span>
                  <span className="text-accent">75%</span>
                </div>
                <div className="w-full bg-primary-foreground/20 h-1 rounded-full overflow-hidden">
                  <div className="bg-accent h-full w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, trendColor }: { title: string; value: string; trend: string; trendColor?: string }) {
  return (
    <div className="luxury-panel p-6">
      <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2 font-semibold">{title}</div>
      <div className="text-4xl font-bold text-foreground">{value}</div>
      <div className={`text-[9px] mt-2 font-bold uppercase tracking-widest ${trendColor || "text-muted-foreground"}`}>{trend}</div>
    </div>
  );
}
