import React, { createContext, useContext, useState } from 'react';

type AnnouncementContextType = {
  banner: string;
  setBanner: (text: string) => void;
  isVisible: boolean;
  setIsVisible: (v: boolean) => void;
};

const AnnouncementContext = createContext<AnnouncementContextType>({
  banner: '',
  setBanner: () => {},
  isVisible: false,
  setIsVisible: () => {},
});

export const AnnouncementProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [banner, setBanner] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  return (
    <AnnouncementContext.Provider value={{ banner, setBanner, isVisible, setIsVisible }}>
      {children}
    </AnnouncementContext.Provider>
  );
};

export const useAnnouncement = () => useContext(AnnouncementContext);
