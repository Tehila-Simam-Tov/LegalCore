import React, { useState } from 'react';
import Select from 'react-select';
import axios from 'axios';
 import './FilterByCategory.css';
import { Button } from "./UI/Button/button";
import { Input } from "./UI/Input/input";
import { Label } from "./UI/label";
import { Checkbox } from "./UI/Checkbox/Checkbox";
import { DropdownMenu } from "./UI/dropdown-menu";
// ניתן להוסיף גם: import { Table } from "./UI/Table"; import { toast } from "./UI/toast"; וכו' לפי הצורך

const categories = [
  'TOOLKITS_GUIDES',
  'WEBINARS',
  'CASE_STUDIES',
  'INDUSTRY_NEWS',
  'RESEARCH_PAPERS'
];

const categoryOptions = categories.map(cat => ({ value: cat, label: cat }));

type ArticlesByCategory = {
  [category: string]: any[];
};

export default function CategoryArticles() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [articlesByCategory, setArticlesByCategory] = useState<ArticlesByCategory>({});
  const [error, setError] = useState('');
  const [visibleCategories, setVisibleCategories] = useState<string[]>([]);

  const handleSelectChange = async (selected: any) => {
    const selectedVals = selected ? selected.map((opt: any) => opt.value) : [];
    setSelectedCategories(selectedVals);
    setError('');
    setVisibleCategories(selectedVals); // הצג רק את הקטגוריות שנבחרו בפועל
    // מחק מהמאמרים קטגוריות שלא נבחרו
    setArticlesByCategory(prev => {
      const filtered: ArticlesByCategory = {};
      for (const cat of selectedVals) {
        if (prev[cat]) filtered[cat] = prev[cat];
      }
      return filtered;
    });
    const categoriesToFetch = selectedVals.filter((cat: string) => !(cat in articlesByCategory));
    let newArticles: ArticlesByCategory = {};
    try {
      for (const category of categoriesToFetch) {
        const res = await axios.post('http://localhost:3001/api/content/category/names', {
          categoryNames: category
        });
        newArticles[category] = Array.isArray(res.data) ? res.data : [];
      }
      setArticlesByCategory(prev => ({ ...prev, ...newArticles }));
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error loading articles');
    }
  };

  const handleUnselectCategory = (category: string) => {
    setVisibleCategories(prev => prev.filter(cat => cat !== category));
    setSelectedCategories(prev => prev.filter(cat => cat !== category));
    setArticlesByCategory(prev => {
      const updated = { ...prev };
      delete updated[category];
      return updated;
    });
  };

  return (
    <div className="category-articles-container">
      <label className="category-label">
        select categories:
        <Select
          isMulti
          options={categoryOptions}
          value={categoryOptions.filter(opt => selectedCategories.includes(opt.value))}
          onChange={handleSelectChange}
          classNamePrefix="category-select"
          placeholder="select category/s..."
        />
      </label>
      {error && <div className="category-error">{error}</div>}
      <div className="articles-by-category">
        {visibleCategories.length === 0 && <div className="no-articles">Select a category to display articles</div>}
        {visibleCategories.map(category => (
          <div key={category} className="category-section">
            <h3 className="category-title">
              {category}
              <Button variant="destructive" size="sm" onClick={() => handleUnselectCategory(category)}>
                Unselect
              </Button>
            </h3>
            <ul className="articles-list">
              {articlesByCategory[category] && articlesByCategory[category].length > 0 ? (
                articlesByCategory[category].map((article: any) => (
                  <li key={article.id} className="article-item">{article.title}</li>
                ))
              ) : (
                <li className="no-articles">No articles found</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}