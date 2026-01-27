import { useAppStore } from "@/lib/store";
import { MOCK_UNIVERSITIES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Calendar, FileText, CheckCircle2, Clock, Upload } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function ApplicationGuide() {
  const { lockedUniversityId } = useAppStore();
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  if (!lockedUniversityId) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="p-4 rounded-full bg-muted">
          <Clock className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-serif font-bold">Access Locked</h2>
        <p className="text-muted-foreground max-w-md">
          You need to finalize and lock a university choice before we can generate your specific application roadmap.
        </p>
        <Link href="/universities">
          <Button>Go to Selection</Button>
        </Link>
      </div>
    );
  }

  const university = MOCK_UNIVERSITIES.find(u => u.id === lockedUniversityId);

  const TASKS = [
    { id: 1, category: "Documents", title: "Draft Statement of Purpose", deadline: "2 weeks", desc: `Tailor it to ${university?.name}'s specific prompt.` },
    { id: 2, category: "Documents", title: "Request Transcripts", deadline: "ASAP", desc: "Official sealed copies required." },
    { id: 3, category: "Tests", title: "Send GRE Scores", deadline: "1 month", desc: "Code: 4832" },
    { id: 4, category: "Finance", title: "Bank Solvency Certificate", deadline: "2 months", desc: `Show proof of funds for ${university?.tuition}.` },
    { id: 5, category: "Visa", title: "Book Visa Interview", deadline: "3 months", desc: "After receiving I-20." },
  ];

  const progress = (completedTasks.length / TASKS.length) * 100;

  const toggleTask = (id: number) => {
    if (completedTasks.includes(id)) {
      setCompletedTasks(prev => prev.filter(t => t !== id));
    } else {
      setCompletedTasks(prev => [...prev, id]);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-foreground">Application Guide</h1>
        <p className="text-muted-foreground">Target: <span className="font-semibold text-primary">{university?.name}</span></p>
      </div>

      <Card className="bg-primary text-primary-foreground border-none shadow-lg">
        <CardHeader>
          <CardTitle className="flex justify-between items-center text-primary-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-2 bg-primary-foreground/20" indicatorClassName="bg-white" />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {TASKS.map((task) => (
          <Card key={task.id} className={`transition-all ${completedTasks.includes(task.id) ? 'opacity-60 bg-muted/20' : ''}`}>
            <div className="flex items-start p-4 gap-4">
              <Checkbox 
                id={`task-${task.id}`} 
                checked={completedTasks.includes(task.id)}
                onCheckedChange={() => toggleTask(task.id)}
                className="mt-1"
              />
              <div className="flex-1 space-y-1">
                <div className="flex justify-between">
                  <label 
                    htmlFor={`task-${task.id}`} 
                    className={`font-semibold text-lg cursor-pointer ${completedTasks.includes(task.id) ? 'line-through text-muted-foreground' : ''}`}
                  >
                    {task.title}
                  </label>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    task.category === 'Documents' ? 'bg-blue-100 text-blue-700' : 
                    task.category === 'Tests' ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {task.category}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{task.desc}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                  <Calendar className="w-3 h-3" /> Due in {task.deadline}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {progress === 100 && (
         <Card className="bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center text-green-600 dark:text-green-100">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-green-800 dark:text-green-100">Ready to Submit!</h3>
            <p className="text-green-700 dark:text-green-200">You have completed all preliminary tasks. Good luck with your application!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
