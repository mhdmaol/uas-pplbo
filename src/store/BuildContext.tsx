// ============================================================
// Build Context — Global State Management
// Manages current builder state and persisted builds.
// Simulates Supabase / Prisma data layer using localStorage.
// ============================================================

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import {
  IComponent,
  ISavedBuild,
  IBuildItem,
  BuilderSlots,
  SlotKey,
  CompatibilityIssue,
  PowerAssessment,
  PSUSpec,
} from '../types';
import { PCBuild } from '../models/PCBuild';
import { ComponentFactory } from '../models/ComponentFactory';

// ---- Simple ID generator (no external dep needed) ----
function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

// ---- Category → SlotKey mapping ----
const categoryToSlot: Record<string, SlotKey> = {
  CPU: 'cpu',
  MOBO: 'mobo',
  RAM: 'ram',
  PSU: 'psu',
  GPU: 'gpu',
};

// ---- Context Type ----
interface BuildContextType {
  // Builder state
  slots: BuilderSlots;
  buildName: string;
  setBuildName: (name: string) => void;
  addToSlot: (component: IComponent) => void;
  removeFromSlot: (slot: SlotKey) => void;
  clearBuild: () => void;

  // Computed (on-the-fly — not persisted)
  totalCost: number;
  totalPowerDraw: number;
  powerAssessment: PowerAssessment;
  compatibilityIssues: CompatibilityIssue[];
  errorCount: number;
  warningCount: number;

  // Saved builds (persisted to localStorage)
  savedBuilds: ISavedBuild[];
  saveBuild: () => void;
  loadBuild: (build: ISavedBuild) => void;
  deleteBuild: (id: string) => void;
  updateBuildName: (id: string, name: string) => void;

  // Current user (mock)
  currentUserId: string;
}

const BuildContext = createContext<BuildContextType | null>(null);

const STORAGE_KEY = 'pc_builder_saved_builds';
const MOCK_USER_ID = 'user-demo-001';

const emptySlots: BuilderSlots = {
  cpu: null,
  mobo: null,
  ram: null,
  psu: null,
  gpu: null,
};

// ---- Compute PCBuild domain model from slots ----
function computePCBuild(slots: BuilderSlots, buildId: string, userId: string, name: string): PCBuild {
  const build = new PCBuild(buildId, userId, name);
  Object.values(slots).forEach((component) => {
    if (component) {
      const instance = ComponentFactory.create(component);
      build.addComponent(instance);
    }
  });
  return build;
}

export function BuildProvider({ children }: { children: ReactNode }) {
  const [slots, setSlots] = useState<BuilderSlots>(emptySlots);
  const [buildName, setBuildName] = useState('My PC Build');
  const [savedBuilds, setSavedBuilds] = useState<ISavedBuild[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist to localStorage whenever saved builds change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBuilds));
    } catch {
      // localStorage unavailable
    }
  }, [savedBuilds]);

  // ---- Slot management ----
  const addToSlot = useCallback((component: IComponent) => {
    const slotKey = categoryToSlot[component.category];
    if (!slotKey) return;
    setSlots((prev) => ({ ...prev, [slotKey]: component }));
  }, []);

  const removeFromSlot = useCallback((slot: SlotKey) => {
    setSlots((prev) => ({ ...prev, [slot]: null }));
  }, []);

  const clearBuild = useCallback(() => {
    setSlots(emptySlots);
    setBuildName('My PC Build');
  }, []);

  // ---- Computed values (on-the-fly) ----
  const tempBuildId = 'temp-build';
  const build = computePCBuild(slots, tempBuildId, MOCK_USER_ID, buildName);

  const totalCost = build.getTotalCost();
  const totalPowerDraw = build.getTotalPowerDraw();
  const compatibilityIssues = build.validateBuild();
  const errorCount = compatibilityIssues.filter((i) => i.type === 'error').length;
  const warningCount = compatibilityIssues.filter((i) => i.type === 'warning').length;

  // Power assessment
  const psuWattage = slots.psu
    ? (slots.psu.specifications as PSUSpec).wattage
    : 0;

  const powerAssessment: PowerAssessment = (() => {
    if (!slots.psu) {
      return { totalTdp: totalPowerDraw, psuWattage: 0, utilizationPercent: 0, status: 'no_psu' };
    }
    const utilization = psuWattage > 0 ? (totalPowerDraw / psuWattage) * 100 : 0;
    let status: PowerAssessment['status'];
    if (utilization > 100) {
      status = 'insufficient';
    } else if (utilization > 80) {
      status = 'warning';
    } else {
      status = 'optimal';
    }
    return { totalTdp: totalPowerDraw, psuWattage, utilizationPercent: utilization, status };
  })();

  // ---- Saved builds management ----
  const saveBuild = useCallback(() => {
    const items: IBuildItem[] = Object.values(slots)
      .filter((c): c is IComponent => c !== null)
      .map((c) => ({ componentId: c.id, component: c, quantity: 1 }));

    const newBuild: ISavedBuild = {
      id: generateId(),
      userId: MOCK_USER_ID,
      name: buildName,
      createdAt: new Date().toISOString(),
      items,
    };

    setSavedBuilds((prev) => [newBuild, ...prev]);
  }, [slots, buildName]);

  const loadBuild = useCallback((build: ISavedBuild) => {
    const newSlots: BuilderSlots = { ...emptySlots };
    build.items.forEach((item) => {
      const slotKey = categoryToSlot[item.component.category];
      if (slotKey) newSlots[slotKey] = item.component;
    });
    setSlots(newSlots);
    setBuildName(build.name);
  }, []);

  const deleteBuild = useCallback((id: string) => {
    setSavedBuilds((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const updateBuildName = useCallback((id: string, name: string) => {
    setSavedBuilds((prev) =>
      prev.map((b) => (b.id === id ? { ...b, name } : b))
    );
  }, []);

  return (
    <BuildContext.Provider
      value={{
        slots,
        buildName,
        setBuildName,
        addToSlot,
        removeFromSlot,
        clearBuild,
        totalCost,
        totalPowerDraw,
        powerAssessment,
        compatibilityIssues,
        errorCount,
        warningCount,
        savedBuilds,
        saveBuild,
        loadBuild,
        deleteBuild,
        updateBuildName,
        currentUserId: MOCK_USER_ID,
      }}
    >
      {children}
    </BuildContext.Provider>
  );
}

export function useBuild(): BuildContextType {
  const ctx = useContext(BuildContext);
  if (!ctx) throw new Error('useBuild must be used inside BuildProvider');
  return ctx;
}