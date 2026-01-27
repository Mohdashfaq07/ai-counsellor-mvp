import { useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, AlertCircle, CheckCircle, Info, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function UniversityBrowser() {
  const { 
    recommendedUniversities, 
    generateRecommendations, 
    lockUniversity, 
    lockedUniversityId,
    profile 
  } = useAppStore();
  
  const [, setLocation] = useLocation();

  useEffect(() => {
    generateRecommendations();
  }, [profile]);

  const handleLock = (id: number) => {
    lockUniversity(id);
    setLocation("/application");
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Dream": return "bg-purple-100 text-purple-700 border-purple-200";
      case "Target": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Safe": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  if (!recommendedUniversities.length) return <div>Loading...</div>;

  const grouped = {
    all: recommendedUniversities,
    Dream: recommendedUniversities.filter(u => u.category === "Dream"),
    Target: recommendedUniversities.filter(u => u.category === "Target"),
    Safe: recommendedUniversities.filter(u => u.category === "Safe"),
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">University Selection</h1>
          <p className="text-muted-foreground">Shortlist and lock your final choice to unlock application guidance.</p>
        </div>
        
        {lockedUniversityId && (
          <div className="bg-primary/10 text-primary px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium border border-primary/20">
            <Lock className="w-4 h-4" /> Selection Locked
          </div>
        )}
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Recommendations</TabsTrigger>
          <TabsTrigger value="Dream">Dream</TabsTrigger>
          <TabsTrigger value="Target">Target</TabsTrigger>
          <TabsTrigger value="Safe">Safe</TabsTrigger>
        </TabsList>

        {Object.entries(grouped).map(([key, unis]) => (
          <TabsContent key={key} value={key} className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              {unis.map((uni, index) => (
                <motion.div
                  key={uni.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`overflow-hidden transition-all hover:shadow-md ${lockedUniversityId === uni.id ? 'border-primary ring-2 ring-primary ring-offset-2' : ''}`}>
                    <div className="flex flex-col md:flex-row">
                      {/* Left: Info */}
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <h3 className="text-xl font-bold font-serif">{uni.name}</h3>
                              <Badge variant="outline" className={getCategoryColor(uni.category)}>
                                {uni.category}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground flex items-center gap-2">
                              {uni.location} • Rank #{uni.rank}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                           <div>
                            <span className="block text-muted-foreground text-xs">Tuition</span>
                            <span className="font-medium">{uni.tuition}</span>
                           </div>
                           <div>
                            <span className="block text-muted-foreground text-xs">Acceptance</span>
                            <span className="font-medium">{uni.acceptanceRate}</span>
                           </div>
                           <div>
                            <span className="block text-muted-foreground text-xs">Min GPA</span>
                            <span className="font-medium">{uni.minGPA}</span>
                           </div>
                        </div>

                        <div className="bg-muted/30 p-3 rounded-lg text-sm border border-border">
                          <span className="font-semibold text-primary flex items-center gap-2 mb-1">
                            <Info className="w-4 h-4" /> AI Analysis
                          </span>
                          <p className="text-muted-foreground">{uni.matchReason}</p>
                          {uni.riskFactors.length > 0 && (
                            <div className="mt-2 pt-2 border-t border-border/50">
                              {uni.riskFactors.map((risk, i) => (
                                <div key={i} className="flex items-start gap-2 text-amber-600 text-xs mt-1">
                                  <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
                                  <span>{risk}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right: Action */}
                      <div className="bg-muted/10 p-6 flex flex-col justify-center gap-3 min-w-[200px] border-l border-border">
                        <Button variant="outline" className="w-full">
                          <ExternalLink className="w-4 h-4 mr-2" /> View Details
                        </Button>
                        
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              className="w-full shadow-sm" 
                              variant={lockedUniversityId === uni.id ? "secondary" : "default"}
                              disabled={!!lockedUniversityId && lockedUniversityId !== uni.id}
                            >
                              {lockedUniversityId === uni.id ? (
                                <><CheckCircle className="w-4 h-4 mr-2" /> Locked</>
                              ) : (
                                <><Lock className="w-4 h-4 mr-2" /> Lock Decision</>
                              )}
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Lock {uni.name}?</DialogTitle>
                              <DialogDescription>
                                Locking this university will generate a specific application roadmap. You cannot undo this action in the MVP.
                              </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <Button onClick={() => handleLock(uni.id)}>Confirm & Unlock Roadmap</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
