import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "../../utils/LanguageContext";
import "./LanguageSelector.css";

const languages = [
  { code: "en", label: "English", short: "EN" },
  { code: "hi", label: "हिंदी", short: "HI" },
  { code: "mr", label: "मराठी", short: "MR" },
];

const LanguageSelector = () => {
  const { currentLang, changeLanguage } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = languages.find((l) => l.code === currentLang) || languages[0];

  return (
    <div className="language-selector-wrapper" ref={ref}>
      <button
        type="button"
        className="language-pill-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Change Language"
        aria-expanded={isOpen}
      >
        <span className="material-symbols-outlined lang-globe-icon">language</span>
        <span className="lang-code-text">{current.short}</span>
        <span className="material-symbols-outlined lang-chevron">
          {isOpen ? "expand_less" : "expand_more"}
        </span>
      </button>

      {isOpen && (
        <div className="language-menu shadow-lg">
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              className={`language-option ${lang.code === currentLang ? "active" : ""}`}
              onClick={() => {
                changeLanguage(lang.code);
                setIsOpen(false);
              }}
            >
              <span className="lang-label">{lang.label}</span>
              {lang.code === currentLang && (
                <span className="material-symbols-outlined lang-check-icon">check</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
