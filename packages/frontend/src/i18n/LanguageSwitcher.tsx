import React from 'react';

function LanguageSwitcher() {
  const currentLang = localStorage.getItem('lang') || 'en';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    localStorage.setItem('lang', newLang);
    window.location.reload(); // כדי שיריץ מחדש את runLiveTranslation()
  };

  return (
    <select onChange={handleChange} defaultValue={currentLang}>
      <option value="en">English</option>
      <option value="he">עברית</option>
      <option value="fr">Français</option>
      <option value="ar">العربية</option>
      <option value="es">Español</option>
    </select>
  );
}

export default LanguageSwitcher;
