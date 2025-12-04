import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface User {
  id: string;
  email: string;
  name: string;
  role: "parent" | "student";
  childProfile?: ChildProfile;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  preferredLearningStyle:
    | "read-write"
    | "visual"
    | "interactive";
  totalLearningTime: number;
  lessonsCompleted: number;
  badges: Badge[];
  xp: number;
  streak: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate: string;
}

export interface Lesson {
  id: string;
  title: string;
  topic: string;
  category: string;
  description: string;
  progress: number;
  availableModes: ("read-write" | "visual" | "interactive")[];
  thumbnail: string;
  color: string;
}

export interface ScheduledLesson {
  id: string;
  lessonId: string;
  lesson: Lesson;
  day: string;
  timeSlot: string;
  childId: string;
}

export interface Notification {
  id: string;
  type:
    | "lesson-completed"
    | "badge-earned"
    | "weekly-update"
    | "mode-usage";
  title: string;
  message: string;
  date: string;
  read: boolean;
  childId?: string;
}

interface AppContextType {
  currentUser: User | null;
  hasCompletedOnboarding: boolean;
  childProfiles: ChildProfile[];
  lessons: Lesson[];
  scheduledLessons: ScheduledLesson[];
  notifications: Notification[];
  login: (
    email: string,
    password: string,
    role: "parent" | "student",
  ) => Promise<void>;
  logout: () => void;
  signup: (
    email: string,
    password: string,
    name: string,
  ) => Promise<void>;
  completeOnboarding: () => void;
  addChildProfile: (
    profile: Omit<
      ChildProfile,
      | "id"
      | "totalLearningTime"
      | "lessonsCompleted"
      | "badges"
      | "xp"
      | "streak"
    >,
  ) => void;
  updateChildProfile: (
    id: string,
    updates: Partial<ChildProfile>,
  ) => void;
  deleteChildProfile: (id: string) => void;
  scheduleLesson: (lesson: Omit<ScheduledLesson, "id">) => void;
  updateScheduledLesson: (
    id: string,
    updates: Partial<ScheduledLesson>,
  ) => void;
  deleteScheduledLesson: (id: string) => void;
  updateLessonProgress: (
    lessonId: string,
    progress: number,
  ) => void;
  addBadge: (childId: string, badge: Badge) => void;
  markNotificationRead: (id: string) => void;
  updateChildAvatar?: (avatar: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(
  undefined,
);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error(
      "useAppContext must be used within AppProvider",
    );
  }
  return context;
}

const MOCK_LESSONS: Lesson[] = [
  {
    id: "1",
    title: "Traditional Clothing Around the World",
    topic: "Clothing",
    category: "Culture",
    description:
      "Explore traditional clothing from different cultures",
    progress: 65,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#FF6B9D",
  },
  {
    id: "2",
    title: "Festivals and Celebrations",
    topic: "Celebrations",
    category: "Culture",
    description:
      "Learn about festivals celebrated around the world",
    progress: 30,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#4ECDC4",
  },
  {
    id: "3",
    title: "Traditional Foods",
    topic: "Food",
    category: "Culture",
    description:
      "Discover traditional foods from different countries",
    progress: 0,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#FFD93D",
  },
  {
    id: "4",
    title: "Languages of the World",
    topic: "Languages",
    category: "Culture",
    description:
      "Learn greetings and basic words in different languages",
    progress: 0,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#A8E6CF",
  },
  {
    id: "5",
    title: "Heritage Landmarks",
    topic: "Landmarks",
    category: "Culture",
    description:
      "Explore famous landmarks and their significance",
    progress: 0,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#C7CEEA",
  },
  {
    id: "6",
    title: "Family Traditions",
    topic: "Traditions",
    category: "Culture",
    description:
      "Learn about family traditions across different cultures",
    progress: 0,
    availableModes: ["read-write", "visual", "interactive"],
    thumbnail: "",
    color: "#FFDAB9",
  },
];

const LESSONS_VERSION = "1.1"; // Version to track lesson updates

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState<User | null>(
    null,
  );
  const [hasCompletedOnboarding, setHasCompletedOnboarding] =
    useState(false);
  const [childProfiles, setChildProfiles] = useState<
    ChildProfile[]
  >([]);
  const [lessons, setLessons] =
    useState<Lesson[]>(MOCK_LESSONS);
  const [scheduledLessons, setScheduledLessons] = useState<
    ScheduledLesson[]
  >([]);
  const [notifications, setNotifications] = useState<
    Notification[]
  >([]);

  // Load from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    const savedOnboarding = localStorage.getItem(
      "hasCompletedOnboarding",
    );
    const savedProfiles = localStorage.getItem("childProfiles");
    const savedSchedule = localStorage.getItem(
      "scheduledLessons",
    );
    const savedNotifications =
      localStorage.getItem("notifications");
    const savedLessons = localStorage.getItem("lessons");
    const savedLessonsVersion = localStorage.getItem("lessonsVersion");

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedOnboarding)
      setHasCompletedOnboarding(JSON.parse(savedOnboarding));
    if (savedProfiles)
      setChildProfiles(JSON.parse(savedProfiles));
    if (savedSchedule)
      setScheduledLessons(JSON.parse(savedSchedule));
    if (savedNotifications)
      setNotifications(JSON.parse(savedNotifications));
    
    // Only load saved lessons if version matches, otherwise use MOCK_LESSONS
    if (savedLessons && savedLessonsVersion === LESSONS_VERSION) {
      setLessons(JSON.parse(savedLessons));
    } else {
      // Version mismatch or no version, use MOCK_LESSONS and update version
      setLessons(MOCK_LESSONS);
      localStorage.setItem("lessonsVersion", LESSONS_VERSION);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser),
      );
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(
      "hasCompletedOnboarding",
      JSON.stringify(hasCompletedOnboarding),
    );
  }, [hasCompletedOnboarding]);

  useEffect(() => {
    localStorage.setItem(
      "childProfiles",
      JSON.stringify(childProfiles),
    );
  }, [childProfiles]);

  useEffect(() => {
    localStorage.setItem(
      "scheduledLessons",
      JSON.stringify(scheduledLessons),
    );
  }, [scheduledLessons]);

  useEffect(() => {
    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications),
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("lessons", JSON.stringify(lessons));
    localStorage.setItem("lessonsVersion", LESSONS_VERSION);
  }, [lessons]);

  const login = async (
    email: string,
    password: string,
    role: "parent" | "student",
  ) => {
    // Mock login
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: role === "parent" ? "Sarah Johnson" : email, // Use the username for students
      role,
      ...(role === "student" && childProfiles.length > 0
        ? { childProfile: childProfiles[0] }
        : {}),
    };
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const signup = async (
    email: string,
    password: string,
    name: string,
  ) => {
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role: "parent",
    };
    setCurrentUser(user);
  };

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
  };

  const addChildProfile = (
    profile: Omit<
      ChildProfile,
      | "id"
      | "totalLearningTime"
      | "lessonsCompleted"
      | "badges"
      | "xp"
      | "streak"
    >,
  ) => {
    const newProfile: ChildProfile = {
      ...profile,
      id: Math.random().toString(36).substr(2, 9),
      avatar: profile.avatar || "👦", // Ensure avatar always has a default value
      totalLearningTime: 0,
      lessonsCompleted: 0,
      badges: [],
      xp: 0,
      streak: 0,
    };
    setChildProfiles([...childProfiles, newProfile]);
  };

  const updateChildProfile = (
    id: string,
    updates: Partial<ChildProfile>,
  ) => {
    const updatedProfiles = childProfiles.map((p) =>
      p.id === id ? { ...p, ...updates } : p,
    );
    setChildProfiles(updatedProfiles);

    // If the current user is a student and this is their profile, update currentUser too
    if (
      currentUser?.role === "student" &&
      currentUser.childProfile?.id === id
    ) {
      const updatedProfile = updatedProfiles.find(
        (p) => p.id === id,
      );
      if (updatedProfile) {
        setCurrentUser({
          ...currentUser,
          childProfile: updatedProfile,
        });
      }
    }
  };

  const deleteChildProfile = (id: string) => {
    setChildProfiles(childProfiles.filter((p) => p.id !== id));
    setScheduledLessons(
      scheduledLessons.filter((s) => s.childId !== id),
    );
  };

  const scheduleLesson = (
    lesson: Omit<ScheduledLesson, "id">,
  ) => {
    const newScheduledLesson: ScheduledLesson = {
      ...lesson,
      id: Math.random().toString(36).substr(2, 9),
    };
    setScheduledLessons([
      ...scheduledLessons,
      newScheduledLesson,
    ]);
  };

  const updateScheduledLesson = (
    id: string,
    updates: Partial<ScheduledLesson>,
  ) => {
    setScheduledLessons(
      scheduledLessons.map((s) =>
        s.id === id ? { ...s, ...updates } : s,
      ),
    );
  };

  const deleteScheduledLesson = (id: string) => {
    setScheduledLessons(
      scheduledLessons.filter((s) => s.id !== id),
    );
  };

  const updateLessonProgress = (
    lessonId: string,
    progress: number,
  ) => {
    setLessons(
      lessons.map((l) =>
        l.id === lessonId ? { ...l, progress } : l,
      ),
    );
  };

  const addBadge = (childId: string, badge: Badge) => {
    setChildProfiles(
      childProfiles.map((p) =>
        p.id === childId
          ? { ...p, badges: [...p.badges, badge] }
          : p,
      ),
    );
  };

  const markNotificationRead = (id: string) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    );
  };

  const updateChildAvatar = (avatar: string) => {
    if (
      currentUser?.role === "student" &&
      currentUser.childProfile
    ) {
      const updatedProfile = {
        ...currentUser.childProfile,
        avatar,
      };

      // Update the child profile in childProfiles array
      setChildProfiles(
        childProfiles.map((p) =>
          p.id === currentUser.childProfile?.id
            ? updatedProfile
            : p,
        ),
      );

      // Update the current user with the new avatar
      setCurrentUser({
        ...currentUser,
        childProfile: updatedProfile,
      });
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        hasCompletedOnboarding,
        childProfiles,
        lessons,
        scheduledLessons,
        notifications,
        login,
        logout,
        signup,
        completeOnboarding,
        addChildProfile,
        updateChildProfile,
        deleteChildProfile,
        scheduleLesson,
        updateScheduledLesson,
        deleteScheduledLesson,
        updateLessonProgress,
        addBadge,
        markNotificationRead,
        updateChildAvatar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}