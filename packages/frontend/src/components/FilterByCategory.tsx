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
    <div className="category-articles-container mb-6">
      <label className="category-label font-bold text-white mr-2">
        Select categories:
        <Select
          isMulti
          options={categories}
          value={categories.filter(opt => selectedCategories.includes(opt.value))}
          onChange={handleSelectChange}
          classNamePrefix="category-select"
          placeholder="Select category/s..."
        />
      </label>
    </div>
  );
}