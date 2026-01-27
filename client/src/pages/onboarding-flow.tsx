import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, GraduationCap, Globe, Wallet } from "lucide-react";

const step1Schema = z.object({
  targetDegree: z.enum(["Masters", "Bachelors", "PhD"]),
  fieldOfStudy: z.string().min(2, "Field of study is required"),
  preferredCountries: z.string().min(1, "Please select at least one country (comma separated if needed)"), // Simplified for MVP
});

const step2Schema = z.object({
  currentGPA: z.coerce.number().min(0).max(4.0),
  workExperienceYears: z.coerce.number().min(0),
  greScore: z.coerce.number().optional(),
  toeflScore: z.coerce.number().optional(),
});

const step3Schema = z.object({
  budget: z.coerce.number().min(1000, "Budget must be realistic"),
});

export default function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;
  const { updateProfile, completeOnboarding } = useAppStore();
  const [, setLocation] = useLocation();

  const form1 = useForm<z.infer<typeof step1Schema>>({ resolver: zodResolver(step1Schema) });
  const form2 = useForm<z.infer<typeof step2Schema>>({ resolver: zodResolver(step2Schema) });
  const form3 = useForm<z.infer<typeof step3Schema>>({ resolver: zodResolver(step3Schema) });

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const onStep1Submit = (data: z.infer<typeof step1Schema>) => {
    updateProfile({
      targetDegree: data.targetDegree,
      fieldOfStudy: data.fieldOfStudy,
      preferredCountries: data.preferredCountries.split(",").map(c => c.trim()),
    });
    nextStep();
  };

  const onStep2Submit = (data: z.infer<typeof step2Schema>) => {
    updateProfile({
      currentGPA: data.currentGPA,
      workExperienceYears: data.workExperienceYears,
      testScores: {
        gre: data.greScore || undefined,
        toefl: data.toeflScore || undefined,
      },
    });
    nextStep();
  };

  const onStep3Submit = (data: z.infer<typeof step3Schema>) => {
    updateProfile({
      budget: data.budget,
    });
    completeOnboarding();
    setLocation("/dashboard");
  };

  const variants = {
    enter: { x: 20, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -20, opacity: 0 },
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl overflow-hidden border-t-4 border-t-primary">
        <div className="bg-muted/50 p-6 border-b">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Profile Setup</h2>
            <span className="text-sm font-medium text-primary">Step {step} of {totalSteps}</span>
          </div>
          <Progress value={(step / totalSteps) * 100} className="h-2" />
        </div>

        <CardContent className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="p-3 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground">Study Goals</h3>
                    <p className="text-muted-foreground">Where do you want to go?</p>
                  </div>
                </div>

                <form id="step1-form" onSubmit={form1.handleSubmit(onStep1Submit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Target Degree</Label>
                      <Select 
                        onValueChange={(val) => form1.setValue("targetDegree", val as any)}
                        defaultValue={form1.getValues("targetDegree")}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select degree" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bachelors">Bachelors</SelectItem>
                          <SelectItem value="Masters">Masters</SelectItem>
                          <SelectItem value="PhD">PhD</SelectItem>
                        </SelectContent>
                      </Select>
                      {form1.formState.errors.targetDegree && <span className="text-red-500 text-sm">{form1.formState.errors.targetDegree.message}</span>}
                    </div>

                    <div className="space-y-2">
                      <Label>Field of Study</Label>
                      <Input 
                        placeholder="e.g. Computer Science" 
                        {...form1.register("fieldOfStudy")}
                        className="h-11"
                      />
                      {form1.formState.errors.fieldOfStudy && <span className="text-red-500 text-sm">{form1.formState.errors.fieldOfStudy.message}</span>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Preferred Countries</Label>
                    <Input 
                      placeholder="e.g. USA, Canada, Germany" 
                      {...form1.register("preferredCountries")}
                      className="h-11"
                    />
                    <p className="text-xs text-muted-foreground">Separate multiple countries with commas.</p>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="p-3 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground">Academic Background</h3>
                    <p className="text-muted-foreground">Help us assess your eligibility.</p>
                  </div>
                </div>

                <form id="step2-form" onSubmit={form2.handleSubmit(onStep2Submit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Current GPA (4.0 Scale)</Label>
                      <Input 
                        type="number" 
                        step="0.01" 
                        placeholder="3.5" 
                        {...form2.register("currentGPA")}
                        className="h-11"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Work Experience (Years)</Label>
                      <Input 
                        type="number" 
                        placeholder="0" 
                        {...form2.register("workExperienceYears")}
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                      <Label>GRE Score (Optional)</Label>
                      <Input 
                        type="number" 
                        placeholder="320" 
                        {...form2.register("greScore")}
                        className="h-11"
                      />
                    </div>
                     <div className="space-y-2">
                      <Label>TOEFL/IELTS Score (Optional)</Label>
                      <Input 
                        type="number" 
                        placeholder="100" 
                        {...form2.register("toeflScore")}
                        className="h-11"
                      />
                    </div>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="p-3 rounded-full bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300">
                    <Wallet className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground">Financial Planning</h3>
                    <p className="text-muted-foreground">Let's be realistic about costs.</p>
                  </div>
                </div>

                <form id="step3-form" onSubmit={form3.handleSubmit(onStep3Submit)} className="space-y-6">
                  <div className="space-y-2">
                    <Label>Annual Budget (USD)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                      <Input 
                        type="number" 
                        placeholder="40000" 
                        {...form3.register("budget")}
                        className="h-11 pl-8"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">Includes tuition and living expenses per year.</p>
                  </div>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-sm text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800">
                    <strong>Note:</strong> Our AI will prioritize universities that fit within this budget, but will also show you 'Dream' options that might require scholarships.
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className="bg-muted/30 p-6 flex justify-between">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={step === 1}
            className="h-11 px-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>

          {step === 1 && (
            <Button onClick={form1.handleSubmit(onStep1Submit)} className="h-11 px-8 shadow-md">
              Next <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {step === 2 && (
             <Button onClick={form2.handleSubmit(onStep2Submit)} className="h-11 px-8 shadow-md">
              Next <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {step === 3 && (
             <Button onClick={form3.handleSubmit(onStep3Submit)} className="h-11 px-8 shadow-md">
              Analyze Profile <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
