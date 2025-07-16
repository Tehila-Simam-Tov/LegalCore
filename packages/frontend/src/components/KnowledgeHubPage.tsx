import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { getAllContent, deleteContent } from '../services/contentServise';
import { ContentItem } from '@base-project/shared/src/models/Content';
import { Button } from '../components/UI/Button/button';
import { useNavigate } from 'react-router-dom';
import CategoryArticles from './FilterByCategory';
import { PencilLine, Trash2, Download } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/UI/tooltip";
const handleDownloadPdf = async (id: string, title: string) => {
    try {
        const response = await fetch(`http://localhost:3001/api/content/${id}/pdf`);
        if (!response.ok) {
            alert('לא ניתן להוריד את המאמר. ייתכן שהוא לא קיים או שיש שגיאה בשרת.');
            return;
        }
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
export const KnowledgeHubPage: React.FC = () => {
    const [contentItems, setContentItems] = useState<ContentItem[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>(['ALL']);
    const [visibleCount, setVisibleCount] = useState(3);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (selectedCategories.includes('ALL')) {
            loadContent();
        } else if (selectedCategories.length > 0) {
            fetchFilteredContent(selectedCategories);
        }
    }, [selectedCategories]);

    useEffect(() => {
        loadContent();
    }, []);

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

    // קריאה לשרת לסינון לפי קטגוריות
    const fetchFilteredContent = async (categories: string[]) => {
        setLoading(true);
        setError(null);
        try {
            const res = await axios.post('http://localhost:3001/api/content/category/names', {
                categoryNames: categories
            });
            setContentItems(res.data); // הנח שהשרת מחזיר מערך מאמרים
        } catch {
            setError('Failed to filter articles.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        const success = await deleteContent(id);
        if (success) {
            setContentItems((prev) => prev.filter((item) => item.id !== id));
        } else {
            alert('Deletion failed');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <p className="text-center py-4 text-destructive">{error}</p>;
    if (contentItems.length === 0)
        return <p className="text-center py-4">No articles available.</p>;

    return (
        <div className="flex flex-col items-center px-4 bg-card/80 mb-20">
            <div className="w-full max-w-7xl mt-4 mb-2">
                <h1 className="text-5xl font-oswald font-bold text-white text-center break-words">
                    Knowledge Hub
                </h1>
            </div>

            <div className="w-full max-w-7xl flex justify-end mb-6">
                <Button onClick={() => navigate('/add-content-type')} variant="default">
                    Add Article
                </Button>
            </div>
            <div>
                <CategoryArticles
                    selectedCategories={selectedCategories}
                    setSelectedCategories={setSelectedCategories}
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-6 gap-6 w-full max-w-7xl">
                {contentItems.slice(0, visibleCount).map((item) => (
                    <div
                        key={item.id}
                        className="border border-primary/20 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-card text-white flex flex-col sm:col-span-2 lg:col-span-2 h-80"
                    >
                        <h2 className="text-xl font-semibold mb-3 text-primary break-words whitespace-pre-wrap">
                            {item.title}
                        </h2>
                        <p className="text-base text-gray-100 mb-4 flex-grow overflow-hidden break-words whitespace-pre-wrap">
                            {item.description}
                        </p>
                        <div className="text-sm flex flex-col gap-1 mb-4 text-gray-200 break-words whitespace-pre-wrap">
                            <span>
                                <span className="text-white font-semibold">Category:</span> {item.categoryid}
                            </span>
                            <span>
                                <span className="text-white font-semibold">Type:</span> {item.typeid}
                            </span>
                            <span>
                                <span className="text-white font-semibold">Status:</span> {item.statusid}
                            </span>
                        </div>
                        <div className="flex justify-between items-center mt-auto">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigate(`/article/${item.id}`)}
                                className="text-white px-2 flex items-center"
                            >
                                <span className="font-medium text-sm">Read More</span>
                            </Button>
                            <div className="flex gap-2">
                                <div className="flex gap-2">
                                    <TooltipProvider>
                                        <div className="flex gap-2">
                                            {/* Edit Icon with Tooltip */}
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => navigate(`/edit-article/${item.id}`)}
                                                    >
                                                        <PencilLine className="w-5 h-5 text-white" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent
                                                    side="bottom"
                                                    sideOffset={6}
                                                    className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md"
                                                >
                                                    Edit
                                                </TooltipContent>
                                            </Tooltip>

                                            {/* Delete Icon with Tooltip */}
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handleDelete(item.id)}
                                                    >
                                                        <Trash2 className="w-5 h-5 text-white" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent
                                                    side="bottom"
                                                    sideOffset={6}
                                                    className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md"
                                                >
                                                    Delete
                                                </TooltipContent>
                                            </Tooltip>
                                              {/* Download PDF Icon with Tooltip */}
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => handleDownloadPdf(item.id, item.title)}
                                                >
                                                    <Download className="w-5 h-5 text-white" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent
                                                side="bottom"
                                                sideOffset={6}
                                                className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md"
                                            >
                                                Download PDF
                                            </TooltipContent>
                                        </Tooltip>
                                        </div>
                                    </TooltipProvider>

                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};