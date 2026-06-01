import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  name: string;
  email: string;
  role: "FAN" | "DJ" | "PROMOTER";
  avatar?: string;
}

interface AppState {
  user: User | null;
  savedEvents: string[];
  followedDJs: string[];
  notifications: Notification[];
  audioPlaying: string | null;

  setUser: (user: User | null) => void;
  toggleSaveEvent: (eventId: string) => void;
  toggleFollowDJ: (djId: string) => void;
  addNotification: (notification: Notification) => void;
  dismissNotification: (id: string) => void;
  setAudioPlaying: (trackId: string | null) => void;
}

interface Notification {
  id: string;
  type: "event" | "dj" | "system";
  message: string;
  timestamp: Date;
  read: boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      savedEvents: [],
      followedDJs: [],
      notifications: [],
      audioPlaying: null,

      setUser: (user) => set({ user }),

      toggleSaveEvent: (eventId) =>
        set((state) => ({
          savedEvents: state.savedEvents.includes(eventId)
            ? state.savedEvents.filter((id) => id !== eventId)
            : [...state.savedEvents, eventId],
        })),

      toggleFollowDJ: (djId) =>
        set((state) => ({
          followedDJs: state.followedDJs.includes(djId)
            ? state.followedDJs.filter((id) => id !== djId)
            : [...state.followedDJs, djId],
        })),

      addNotification: (notification) =>
        set((state) => ({
          notifications: [notification, ...state.notifications].slice(0, 20),
        })),

      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        })),

      setAudioPlaying: (trackId) => set({ audioPlaying: trackId }),
    }),
    {
      name: "dj-platform-store",
      partialize: (state) => ({
        user: state.user,
        savedEvents: state.savedEvents,
        followedDJs: state.followedDJs,
      }),
    }
  )
);
