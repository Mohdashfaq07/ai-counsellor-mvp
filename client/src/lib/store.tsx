import { create } from "zustand";
import { persist } from "zustand/middleware";
import { University, UserProfile, calculateProfileStrength, getAIRecommendations } from "./mock-data";

export type Stage = "landing" | "onboarding" | "dashboard" | "chat" | "universities" | "application";

interface AppState {
  // User Data
  isAuthenticated: boolean;
  user: {
    name: string;
    email: string;
  } | null;
  profile: UserProfile | null;
  
  // App Flow
  currentStage: Stage;
  stagesUnlocked: Stage[];
  
  // University Selection
  recommendedUniversities: University[];
  shortlistedUniversities: number[]; // IDs
  lockedUniversityId: number | null;
  
  // Actions
  login: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  addToShortlist: (id: number) => void;
  removeFromShortlist: (id: number) => void;
  lockUniversity: (id: number) => void;
  advanceStage: (stage: Stage) => void;
  generateRecommendations: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      profile: null,
      currentStage: "landing",
      stagesUnlocked: ["landing"],
      recommendedUniversities: [],
      shortlistedUniversities: [],
      lockedUniversityId: null,

      login: (name, email) => set({ 
        isAuthenticated: true, 
        user: { name, email },
        currentStage: "onboarding", // Move directly to onboarding on login
        stagesUnlocked: ["landing", "onboarding"]
      }),

      logout: () => set({ 
        isAuthenticated: false, 
        user: null, 
        profile: null,
        currentStage: "landing",
        stagesUnlocked: ["landing"]
      }),

      updateProfile: (newProfile) => set((state) => ({
        profile: state.profile ? { ...state.profile, ...newProfile } : newProfile as UserProfile
      })),

      completeOnboarding: () => {
        const { profile } = get();
        if (!profile) return;
        
        set((state) => ({
          currentStage: "dashboard",
          stagesUnlocked: [...state.stagesUnlocked, "dashboard", "chat", "universities"]
        }));
        
        get().generateRecommendations();
      },

      generateRecommendations: () => {
        const { profile } = get();
        if (profile) {
          const recs = getAIRecommendations(profile);
          set({ recommendedUniversities: recs });
        }
      },

      addToShortlist: (id) => set((state) => ({
        shortlistedUniversities: [...state.shortlistedUniversities, id]
      })),

      removeFromShortlist: (id) => set((state) => ({
        shortlistedUniversities: state.shortlistedUniversities.filter(uid => uid !== id)
      })),

      lockUniversity: (id) => set((state) => ({
        lockedUniversityId: id,
        stagesUnlocked: [...state.stagesUnlocked, "application"]
      })),

      advanceStage: (stage) => set((state) => {
        if (state.stagesUnlocked.includes(stage)) {
          return { currentStage: stage };
        }
        return {};
      }),
    }),
    {
      name: "ai-counsellor-storage",
    }
  )
);
