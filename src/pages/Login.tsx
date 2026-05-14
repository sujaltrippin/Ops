import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/authStore";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { KeyRound, Hexagon } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState("Su123");
  const [password, setPassword] = useState("0909");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "Su123" && password === "0909") {
      login({
        id: "1",
        email: "sujal.uttekar@stayvista.com",
        full_name: "Aditi Sharma",
        role: "admin",
        avatar_url: "https://ui-avatars.com/api/?name=Aditi+Sharma&background=EAE6FF&color=635BFF"
      });
      navigate("/");
    } else if (username === "super123" && password === "password") {
      login({
        id: "2",
        email: "supervisor@stayvista.com",
        full_name: "Rahul Kapoor",
        role: "supervisor",
        avatar_url: "https://ui-avatars.com/api/?name=Rahul+Kapoor&background=FFEAE6&color=FF635B"
      });
      navigate("/");
    } else if (username === "butler123" && password === "password") {
      login({
        id: "3",
        email: "vaibhav@stayvista.com",
        full_name: "Vaibhav Pawar",
        role: "butler",
        avatar_url: "https://ui-avatars.com/api/?name=Vaibhav+Pawar&background=E6FFE6&color=5BFF63"
      });
      navigate("/");
    } else {
      toast.error("Invalid username or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md relative z-10 flex flex-col items-center">
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="text-primary flex items-center justify-center relative mb-4">
            <Hexagon className="h-16 w-16 fill-primary/10 text-primary stroke-[1.5]" />
            <div className="absolute inset-0 m-auto h-6 w-6 rounded-full bg-primary" />
          </div>
          <h1 className="font-bold text-4xl tracking-tight text-foreground mb-2">StayVista</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <Card className="w-full bg-card rounded-2xl shadow-sm border-border overflow-hidden">
          <CardContent className="pt-8 pb-8 px-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium text-foreground">Username</Label>
                <Input 
                  id="username" 
                  type="text" 
                  className="bg-transparent h-12 border-border focus-visible:ring-primary/20" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="bg-transparent h-12 border-border focus-visible:ring-primary/20" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full h-12 text-sm font-bold mt-6 bg-primary text-primary-foreground hover:bg-primary/90 group rounded-xl">
                Sign In
                <KeyRound className="ml-2 h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
