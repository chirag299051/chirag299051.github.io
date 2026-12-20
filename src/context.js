import { createContext, useState, useEffect, useRef } from "react";
export const Context = createContext();
export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const clickedSection = useRef(false);
  useEffect(() => {
    let scrollTimeout;
    const handleScroll = () => {
      if (clickedSection.current) {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          clickedSection.current = false;
          handleScroll();
        }, 150);
        return;
      }
      const sections = document.querySelectorAll("section[id]");
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        setActiveSection("Contact");
        return;
      }
      let current = "";
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom > 150) current = section.id;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);
  const navigateToSection = (section) => {
    clickedSection.current = true;
    setActiveSection(section);
  };
  return (
    <Context.Provider
      value={{
        darkMode,
        setDarkMode,
        activeSection,
        setActiveSection,
        navigateToSection,
      }}
    >
      {children}
    </Context.Provider>
  );
}
