import { useAppStore } from "@/lib/store";
import { calculateProfileStrength } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, MessageSquare, School, FileCheck, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const { profile, user } = useAppStore();

  if (!profile) return null;

  const score = calculateProfileStrength(profile);
  
  const chartData = [
    { name: "Strength", value: score, fill: "hsl(var(--primary))" }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">
          Welcome back, {user?.name.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-2">
          Here is your academic profile analysis. Your journey to {profile.preferredCountries[0]} starts here.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Strength Card */}
        <Card className="col-span-1 md:col-span-2 shadow-sm border-l-4 border-l-primary overflow-hidden relative">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp className="w-32 h-32" />
          </div>
          <CardHeader>
            <CardTitle>Profile Strength</CardTitle>
            <CardDescription>Based on your academic & professional background</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-8">
            <div className="h-[200px] w-[200px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  innerRadius="80%" 
                  outerRadius="100%" 
                  barSize={10} 
                  data={chartData} 
                  startAngle={90} 
                  endAngle={-270}
                >
                  <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                  />
                  <RadialBar
                    background
                    dataKey="value"
                    cornerRadius={30}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-4xl font-bold font-serif text-primary">{score}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">Score</span>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h4 className="font-semibold text-lg mb-2">Analysis Summary</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {score > 80 
                    ? "Exceptional profile! You have a high chance of getting into top-tier universities. Your GPA and test scores are strong assets." 
                    : score > 60
                      ? "Solid profile. You are well-positioned for Target universities. Focus on your Statement of Purpose to boost your chances for Dream schools."
                      : "Developing profile. We recommend focusing on Safe and Target schools, or boosting your test scores to unlock more options."
                  }
                </p>
              </div>
              
              <div className="flex gap-2 text-sm">
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Academics
                </div>
                {score < 70 && (
                   <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Budget Constraints
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps Card */}
        <Card className="col-span-1 shadow-sm bg-primary text-primary-foreground border-none relative overflow-hidden">
          <div className="absolute -bottom-10 -right-10 bg-white/10 w-40 h-40 rounded-full blur-2xl" />
          <CardHeader>
            <CardTitle className="text-primary-foreground">Next Action</CardTitle>
            <CardDescription className="text-primary-foreground/80">Keep moving forward</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">Consult AI Counsellor</p>
                  <p className="text-xs opacity-70">Discuss your profile strengths</p>
                </div>
              </div>
              <div className="w-0.5 h-6 bg-white/20 ml-4 my-1" />
               <div className="flex items-center gap-3 opacity-50">
                <div className="p-2 bg-white/10 rounded-lg">
                  <School className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">Shortlist Universities</p>
                  <p className="text-xs opacity-70">Find your best fit</p>
                </div>
              </div>
            </div>

            <Link href="/chat">
              <Button variant="secondary" className="w-full shadow-lg">
                Start Consultation <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-xl font-serif font-bold mt-8 mb-4">Your Roadmap</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/chat">
          <div className="group p-6 rounded-xl border border-border bg-card hover:shadow-md transition-all cursor-pointer">
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 w-fit rounded-lg text-primary group-hover:scale-110 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">1. AI Consultation</h3>
            <p className="text-sm text-muted-foreground">Ask questions, understand risks, and refine your strategy.</p>
          </div>
        </Link>
        
        <Link href="/universities">
          <div className="group p-6 rounded-xl border border-border bg-card hover:shadow-md transition-all cursor-pointer">
             <div className="mb-4 p-3 bg-teal-50 dark:bg-teal-900/20 w-fit rounded-lg text-teal-600 group-hover:scale-110 transition-transform">
              <School className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">2. University Selection</h3>
            <p className="text-sm text-muted-foreground">Browse Dream, Target, and Safe schools. Lock one to proceed.</p>
          </div>
        </Link>

        <Link href="/application">
          <div className="group p-6 rounded-xl border border-border bg-card hover:shadow-md transition-all cursor-pointer opacity-60">
             <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 w-fit rounded-lg text-purple-600 group-hover:scale-110 transition-transform">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">3. Application Guide</h3>
            <p className="text-sm text-muted-foreground">Get your customized checklist and document requirements.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
