import React, { useEffect, useState } from 'react';
import { getAllContent, deleteContent } from '../services/contentServise';
import { ContentItem } from '@base-project/shared/src/models/Content';
import { Button } from '../components/UI/Button/button';
import { useNavigate } from 'react-router-dom';
import { PencilLine, Trash2 } from "lucide-react"; // למעלה בקובץ
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/UI/tooltip";


const LoadingDots: React.FC = () => {
    return (
        <div className="flex justify-center items-center gap-3 py-10">
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className="dot"
                    style={{ animationDelay: `${i * 0.3}s` }}
                />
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
};

export const KnowledgeHubPage: React.FC = () => {
    const [contentItems, setContentItems] = useState<ContentItem[]>([]);
    const [visibleCount, setVisibleCount] = useState(3);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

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

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        const success = await deleteContent(id);
        if (success) {
            setContentItems((prev) => prev.filter((item) => item.id !== id));
        } else {
            alert('Deletion failed');
        }
    };

    if (loading) return <LoadingDots />;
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
                                <span className="text-white font-semibold">Category:</span> {item.categoryid
                                }
                            </span>
                            <span>
                                <span className="text-white font-semibold">Type:</span> {item.typeid}
                            </span>
                            <span>
                                <span className="text-white font-semibold">Status:</span> {item.statusid}
                            </span>
                        </div>

                        <div className="flex justify-between items-center mt-auto">
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => navigate(`/article/${item.id}`)}
                                            className="text-white px-2 flex items-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="w-5 h-5"  // טיפה יותר גדול
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m3-3h6m0 0v6m0-6L10 14"
                                                />
                                            </svg>
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent
                                        side="bottom"
                                        sideOffset={6}
                                        className="px-3 py-1 rounded bg-white/10 text-white text-sm border border-white/20 backdrop-blur-sm shadow-md"
                                    >
                                        Read More
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>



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
