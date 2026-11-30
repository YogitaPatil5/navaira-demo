"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface EnrollModalContextValue {
  isOpen: boolean;
  openModal: (course?: string) => void;
  closeModal: () => void;
  presetCourse?: string;
}

const EnrollModalContext = createContext<EnrollModalContextValue | undefined>(undefined);

export function EnrollModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetCourse, setPresetCourse] = useState<string | undefined>(undefined);

  const openModal = (course?: string) => {
    setPresetCourse(course);
    setIsOpen(true);
  };
  const closeModal = () => setIsOpen(false);

  return (
    <EnrollModalContext.Provider value={{ isOpen, openModal, closeModal, presetCourse }}>
      {children}
    </EnrollModalContext.Provider>
  );
}

export function useEnrollModal() {
  const ctx = useContext(EnrollModalContext);
  if (!ctx) throw new Error("useEnrollModal must be used within an EnrollModalProvider");
  return ctx;
}
