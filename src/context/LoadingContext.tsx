"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { hasInitialLoaded, markInitialLoaded } from "@/utils/navigationState";

interface LoadingContextType {
  isLoaded: boolean;
  hasLoadedOnce: boolean;
}

const LoadingContext = createContext<LoadingContextType>({
  isLoaded: true,
  hasLoadedOnce: true,
});

export const LoadingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Check whether this browser tab/window already completed initial load
  const [shouldShowLoader, setShouldShowLoader] = useState(() => !hasInitialLoaded());
  const [isLoaded, setIsLoaded] = useState(() => hasInitialLoaded());
  const [hasLoadedOnce, setHasLoadedOnce] = useState(() => hasInitialLoaded());

  const handleLoadingComplete = () => {
    markInitialLoaded();
    setIsLoaded(true);
    setHasLoadedOnce(true);
    setShouldShowLoader(false);
  };

  return (
    <LoadingContext.Provider value={{ isLoaded, hasLoadedOnce }}>
      {shouldShowLoader && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}
      {children}
    </LoadingContext.Provider>
  );
};

export const useSiteLoading = () => useContext(LoadingContext);

