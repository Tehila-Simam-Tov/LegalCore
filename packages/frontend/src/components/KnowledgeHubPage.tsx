import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { PencilLine, Trash2, Download } from "lucide-react";
import { getAllContent, deleteContent } from '../services/contentServise';
import { ContentItem } from '@base-project/shared';
import { Button } from '../components/UI/Button/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/UI/tooltip";
import CategoryArticles from './FilterByCategory';

const LoadingDots: React.FC = () => (
  <div className="flex justify-center items-center gap-3 py-10">
    {[0, 1, 2].map((i) => (
      <span key={i} className="dot" style={{ animationDelay: `${i * 0.3}s` }} />
    ))}
    <style>{`
      .dot {
        width: 12px;
        height: 12px;
        background-color: white;
        border-radius: 50%;
        transform: scale(1);
        animation: pulseScale 1.2s infinite ease-in-out;
      }
      @keyframes pulseScale {
        0%, 100% {
          transform: scale(0.8);
          opacity: 0.3;
        }
        50% {
          transform: scale(1.8);
          opacity: 1;
        }
      }
    `}</style>
  </div>
);

const KnowledgeHubPage: React.FC = () => {
  const [contentItems, setContentItems] = useState<ContentItem[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['ALL']);
  const [visibleCount, setVisibleCount] = useState(3);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<ContentItem | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedCategories.includes('ALL')) loadContent();
    else fetchFilteredContent(selectedCategories);
  }, [selectedCategories]);

  useEffect(() => {
    const handleScroll = () => {
      const bottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;
      if (bottom && visibleCount < contentItems.length) {
        setVisibleCount((prev) => prev + 3);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleCount, contentItems]);

  const loadContent = async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await getAllContent();
      setContentItems(items);
    } catch {
      setError('Failed to load content.');
    } finally {
      setLoading(false);
    }
  };

  const fetchFilteredContent = async (categories: string[]) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('http://localhost:3001/api/content/category/names', {
        categoryNames: categories
      });
      setContentItems(res.data);
    } catch {
      setError('Failed to filter articles.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = async (id: string, title: string) => {
    try {
      const response = await fetch(`http://localhost:3001/api/content/${id}/pdf`);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('שגיאה בהורדת PDF');
      console.error(err);
    }
  };

  const confirmDelete = (item: ContentItem) => setDeleteCandidate(item);

  const executeDelete = async () => {
    if (!deleteCandidate) return;
    const success = await deleteContent(deleteCandidate.id);
    if (success) {
      setContentItems(prev => prev.filter(i => i.id !== deleteCandidate.id));
      setDeleteCandidate(null);
    } else {
      alert('Deletion failed');
    }
  };

  return (
    <div className="flex flex-col items-center px-4 bg-card/80 mb-20">
      {loading && <LoadingDots />}
      
      {deleteCandidate && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-card border border-white/20 rounded-lg p-6 shadow-lg max-w-md w-full text-white space-y-4">
            <h2 className="text-xl font-bold">Delete Article</h2>
            <p>Are you sure you want to delete <span className="font-semibold text-primary">"{deleteCandidate.title}"</span>?</p>
            <div className="flex justify-end gap-3 mt-4">
              <Button variant="outline" onClick={() => setDeleteCandidate(null)}>Cancel</Button>
              <Button variant="destructive" onClick={executeDelete}>Delete</Button>
            </div>
          </div>
        </div>
      )}

      {!loading && (
        <>
          <div className="w-full max-w-7xl mt-4 mb-2">
            <h1 className="text-5xl font-oswald font-bold text-white text-center break-words">Knowledge Hub</h1>
          </div>

          <div className="w-full max-w-7xl flex justify-end mb-6">
            <Button onClick={() => navigate('/add-content-type')} variant="default">Add Article</Button>
          </div>

          <CategoryArticles selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories} />

          {error && <p className="text-center py-4 text-destructive">{error}</p>}
          {!error && contentItems.length === 0 && <p className="text-center py-4">No articles available.</p>}

          <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-6 gap-6 w-full max-w-7xl">
            {contentItems.slice(0, visibleCount).map(item => (
              <div key={item.id} className="border border-primary/20 rounded-xl p-6 bg-card text-white flex flex-col sm:col-span-2 lg:col-span-2 h-auto shadow-md hover:shadow-lg transition-shadow">
                {item.thumbnailurl && (
                  <img src={item.thumbnailurl} alt={item.title} className="rounded-lg mb-3 w-full h-32 object-cover" />
                )}

                <h2 className="text-xl font-semibold mb-1 text-primary break-words whitespace-pre-wrap">{item.title}</h2>
                <p className="text-sm text-gray-100 mb-2 overflow-hidden break-words whitespace-pre-wrap line-clamp-3">{item.description}</p>

                <div className="text-sm text-gray-300 mb-2 space-y-1">
                  <p><b>Category:</b> {item.categoryid}</p>
                  <p><b>Type:</b> {item.typeid}</p>
                  <p><b>Status:</b> {item.statusid}</p>
                </div>

                <div className="flex justify-between items-center mt-auto">
                  <TooltipProvider>
                    <div className="flex gap-2">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => navigate(`/article/${item.id}`)}>Read More</Button>
                        </TooltipTrigger>
                  <TooltipContent side="bottom" sideOffset={6}>
                    Read More
                  </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => navigate(`/edit-article/${item.id}`)}>
                            <PencilLine className="w-5 h-5 text-white" />
                          </Button>
                        </TooltipTrigger>
                    <TooltipContent side="bottom" sideOffset={6}>
                      Edit
                    </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => confirmDelete(item)}
                      >
                            <Trash2 className="w-5 h-5 text-white" />
                          </Button>
                        </TooltipTrigger>
                    <TooltipContent side="bottom" sideOffset={6}>
                      Delete
                    </TooltipContent>
                      </Tooltip>

                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => handleDownloadPdf(item.id, item.title)}>
                            <Download className="w-5 h-5 text-white" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Download PDF</TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default KnowledgeHubPage;
