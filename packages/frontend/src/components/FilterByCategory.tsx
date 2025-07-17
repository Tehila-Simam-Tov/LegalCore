import React from 'react';
import Select from 'react-select';

const categories = [
  { value: 'ALL', label: 'All' },
  { value: 'TOOLKITS_GUIDES', label: 'Toolkits & Guides' },
  { value: 'WEBINARS', label: 'Webinars' },
  { value: 'CASE_STUDIES', label: 'Case Studies' },
  { value: 'INDUSTRY_NEWS', label: 'Industry News' },
  { value: 'RESEARCH_PAPERS', label: 'Research Papers' }
];

type Props = {
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
};

export default function CategoryArticles({ selectedCategories, setSelectedCategories }: Props) {
  const handleSelectChange = (selected: any) => {
    let selectedVals = selected ? selected.map((opt: any) => opt.value) : [];
    // אם נבחרה קטגוריה אחרת בנוסף ל-ALL, הסר את ALL
    if (selectedVals.includes('ALL') && selectedVals.length > 1) {
      selectedVals = selectedVals.filter((val: string) => val !== 'ALL');
    }
    // אם נבחרה רק ALL, השאר רק אותה
    if (selectedVals.includes('ALL')) {
      selectedVals = ['ALL'];
    }
    // אם לא נבחרה אף קטגוריה, הגדר ALL כברירת מחדל
    if (selectedVals.length === 0) {
      selectedVals = ['ALL'];
    }
    setSelectedCategories(selectedVals);
  };

  return (
    <div className="w-full max-w-md mx-auto mb-6">
      <Select
        isMulti
        options={categories}
        value={categories.filter(opt => selectedCategories.includes(opt.value))}
        onChange={handleSelectChange}
        placeholder="Select categories..."
        className="react-select-container"
        classNamePrefix="react-select"
        styles={{
          control: (provided, state) => ({
            ...provided,
            backgroundColor: '#334155',
            borderColor: state.isFocused ? '#D5006D' : '#475569',
            borderWidth: state.isFocused ? '4px' : '1px',
            borderRadius: '12px',
            minHeight: '48px',
            boxShadow: state.isFocused ? '0 0 0 3px rgba(213, 0, 109, 0.1)' : 'none',
            '&:hover': {
              borderColor: '#D5006D',
              borderWidth: '4px'
            }
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: '#334155',
            borderRadius: '12px',
            border: '4px solid #D5006D',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
            zIndex: 9999
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected 
              ? '#D5006D' 
              : state.isFocused 
              ? '#475569' 
              : 'transparent',
            color: '#ffffff',
            padding: '12px 16px',
            '&:hover': {
              backgroundColor: state.isSelected ? '#D5006D' : '#475569'
            }
          }),
          multiValue: (provided) => ({
            ...provided,
            backgroundColor: '#D5006D',
            borderRadius: '8px',
            overflow: 'hidden'
          }),
          multiValueLabel: (provided) => ({
            ...provided,
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: '500'
          }),
          multiValueRemove: (provided) => ({
            ...provided,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: '#B8005A',
              color: '#ffffff'
            }
          }),
          placeholder: (provided) => ({
            ...provided,
            color: '#94a3b8',
            fontSize: '16px'
          }),
          input: (provided) => ({
            ...provided,
            color: '#ffffff'
          }),
          singleValue: (provided) => ({
            ...provided,
            color: '#ffffff'
          }),
          indicatorSeparator: (provided) => ({
            ...provided,
            backgroundColor: '#475569'
          }),
          dropdownIndicator: (provided) => ({
            ...provided,
            color: '#94a3b8',
            '&:hover': {
              color: '#D5006D'
            }
          })
        }}
      />
    </div>
  );
}