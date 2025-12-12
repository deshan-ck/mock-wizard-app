import { createContext, useState } from 'react';

export const WizardContext = createContext();

export const WizardProvider = ({ children }) => {
  const [language, setLanguage] = useState('');
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);

  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date());

  return (
    <WizardContext.Provider value={{
      language, setLanguage,
      image1, setImage1,
      image2, setImage2,
      image3, setImage3,
      location, setLocation,
      description, setDescription,
      date, setDate
    }}>
      {children}
    </WizardContext.Provider>
  );
};
