export interface University {
  id: number;
  name: string;
  location: string;
  rank: number;
  acceptanceRate: string;
  tuition: string;
  programs: string[];
  minGPA: number;
  category: "Dream" | "Target" | "Safe";
  matchReason: string;
  riskFactors: string[];
}

export interface UserProfile {
  targetDegree: "Masters" | "Bachelors" | "PhD";
  fieldOfStudy: string;
  currentGPA: number; // 4.0 scale
  testScores: {
    gre?: number;
    toefl?: number;
    sat?: number;
  };
  budget: number; // Annual in USD
  workExperienceYears: number;
  preferredCountries: string[];
}

// Dummy Database of Universities
export const MOCK_UNIVERSITIES: Omit<University, "category" | "matchReason" | "riskFactors">[] = [
  {
    id: 1,
    name: "Stanford University",
    location: "California, USA",
    rank: 3,
    acceptanceRate: "4%",
    tuition: "$60,000",
    programs: ["Computer Science", "Business", "Engineering"],
    minGPA: 3.8
  },
  {
    id: 2,
    name: "Massachusetts Institute of Technology (MIT)",
    location: "Massachusetts, USA",
    rank: 1,
    acceptanceRate: "4%",
    tuition: "$58,000",
    programs: ["Computer Science", "Engineering", "Physics"],
    minGPA: 3.9
  },
  {
    id: 3,
    name: "University of Toronto",
    location: "Toronto, Canada",
    rank: 21,
    acceptanceRate: "43%",
    tuition: "$45,000",
    programs: ["Computer Science", "Arts", "Medicine"],
    minGPA: 3.5
  },
  {
    id: 4,
    name: "Technical University of Munich",
    location: "Munich, Germany",
    rank: 50,
    acceptanceRate: "8%",
    tuition: "$0 (Fees only)",
    programs: ["Engineering", "Informatics", "Management"],
    minGPA: 3.0
  },
  {
    id: 5,
    name: "Arizona State University",
    location: "Arizona, USA",
    rank: 156,
    acceptanceRate: "88%",
    tuition: "$32,000",
    programs: ["Business", "Engineering", "Design"],
    minGPA: 3.0
  },
  {
    id: 6,
    name: "Imperial College London",
    location: "London, UK",
    rank: 6,
    acceptanceRate: "14%",
    tuition: "£35,000",
    programs: ["Medicine", "Engineering", "Science"],
    minGPA: 3.7
  },
  {
    id: 7,
    name: "Georgia Institute of Technology",
    location: "Atlanta, USA",
    rank: 38,
    acceptanceRate: "21%",
    tuition: "$33,000",
    programs: ["Computer Science", "Engineering"],
    minGPA: 3.5
  },
   {
    id: 8,
    name: "University of Melbourne",
    location: "Melbourne, Australia",
    rank: 33,
    acceptanceRate: "70%",
    tuition: "$42,000",
    programs: ["Law", "Business", "Arts"],
    minGPA: 3.2
  }
];

export function calculateProfileStrength(profile: UserProfile): number {
  let score = 0;
  // GPA Weight (40%)
  score += (profile.currentGPA / 4.0) * 40;
  
  // Work Experience (20%) - Cap at 5 years
  score += Math.min(profile.workExperienceYears, 5) * 4;
  
  // Test Scores (Mock logic) (20%)
  if (profile.testScores.gre && profile.testScores.gre > 310) score += 15;
  if (profile.testScores.toefl && profile.testScores.toefl > 90) score += 5;
  
  // Budget (20%) - Higher budget opens more doors (cynical but true for intl students)
  if (profile.budget > 50000) score += 20;
  else if (profile.budget > 30000) score += 10;
  else score += 5;

  return Math.min(Math.round(score), 100);
}

// "AI" Logic to categorize universities based on profile
export function getAIRecommendations(profile: UserProfile): University[] {
  return MOCK_UNIVERSITIES.map(uni => {
    let category: "Dream" | "Target" | "Safe" = "Dream";
    let matchReason = "";
    let riskFactors: string[] = [];

    const gpaDiff = profile.currentGPA - uni.minGPA;

    if (gpaDiff >= 0.5) {
      category = "Safe";
      matchReason = "Your GPA is significantly above their average intake.";
    } else if (gpaDiff >= 0) {
      category = "Target";
      matchReason = "Your academic profile aligns well with their typical student.";
    } else {
      category = "Dream";
      matchReason = "Ambitious choice given current academic standing.";
      riskFactors.push("GPA is below recommended minimum.");
    }

    // Budget check
    const cost = parseInt(uni.tuition.replace(/[^0-9]/g, "")) || 0;
    if (uni.tuition.includes("$") && cost > profile.budget + 5000) {
      riskFactors.push(`Tuition exceeds budget by approx $${cost - profile.budget}.`);
      if (category === "Safe") category = "Target"; // Downgrade safety if expensive
    }

    return {
      ...uni,
      category,
      matchReason,
      riskFactors
    };
  }).sort((a, b) => {
    // Sort logic: Target first, then Safe, then Dream
    const priority = { "Target": 0, "Safe": 1, "Dream": 2 };
    return priority[a.category] - priority[b.category];
  });
}

export const CHAT_INITIAL_MESSAGES = [
  {
    role: "assistant",
    content: "Hello! I'm your AI Counsellor. I've analyzed your profile. You have a strong background in Computer Science, but we need to be careful with your budget constraints for US universities. What's on your mind? We can discuss university selection, scholarship chances, or visa processes."
  }
];

export function generateAIResponse(message: string, profile: UserProfile | null): string {
  const msg = message.toLowerCase();
  
  if (!profile) return "Please complete your profile first so I can give you better advice.";

  if (msg.includes("scholarship") || msg.includes("funding")) {
    return "Based on your GPA of " + profile.currentGPA + ", you are eligible for merit-based scholarships at universities like Arizona State. However, for top-tier schools like MIT, funding is extremely competitive. I recommend focusing on external grants or looking at German universities where tuition is zero.";
  }
  
  if (msg.includes("chance") || msg.includes("get in")) {
    if (profile.currentGPA < 3.5) {
      return "For top-ranked schools, it will be a challenge with your current GPA. I suggest building a strong portfolio or gaining more work experience to offset the academic metrics. Have you considered looking at Safe options like ASU?";
    }
    return "Your profile is competitive! You have a good shot at Target schools. Ensure your Statement of Purpose is strong and highlights your specific research interests.";
  }

  if (msg.includes("visa") || msg.includes("document")) {
    return "Once you lock a university, I will generate a specific checklist for that country. Generally, you'll need your I-20 (for US), proof of funds covering one year of expenses, and your passport. Make sure your finances are liquid at least 3 months before the interview.";
  }

  return "That's a great question. In the context of your goal to study " + profile.fieldOfStudy + ", I think you should prioritize curriculum fit over just ranking. Do you want to review your university shortlist?";
}
