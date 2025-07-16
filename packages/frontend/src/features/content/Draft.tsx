

import React, { useEffect, useState, useRef } from "react";
import * as draftApi from "../../services/draftApi";
import { Editor } from "@tinymce/tinymce-react";
import type { Editor as TinyMCEEditor } from "tinymce";
import { Button } from "@mui/material";

function Draft() {
  const [draft, setDraft] = useState<draftApi.Draft | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [conflict, setConflict] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [drafts, setDrafts] = useState<draftApi.Draft[]>([]);
  const [showRecycleBin, setShowRecycleBin] = useState(false);

  // סל מחזור כללי
  const [userVersions, setUserVersions] = useState<any[]>([]);
  const [showUserRecycleBin, setShowUserRecycleBin] = useState(false);

  const editorRef = useRef<TinyMCEEditor | null>(null);
  const PLACEHOLDER_TEXT = 'Write your content here...';
  //----
  useEffect(() => {
    if (!draft) return;
    const interval = setInterval(() => {
      localStorage.setItem(
        `draft-autosave-${draft.id}`,
        JSON.stringify({
          content,
          updated_at: new Date().toISOString(),
        })
      );
    }, 30000);
    return () => clearInterval(interval);
  }, [draft?.id, content]);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
  }, []);

  useEffect(() => {
    if (!userId) return;
    draftApi.getDraftsByUser(userId).then(setDrafts).catch(() => setDrafts([]));
  }, [userId, draft?.id]);

  const handleSelectDraft = async (draftId: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await draftApi.getDraft(draftId);
      setDraft(data);
      setContent(data.content);
      setConflict(null);
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to load draft");
      setDraft(null);
      setContent("");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    setLoading(true);
    setError(null);

    if (!userId) {
      setError("Please log in first.");
      setLoading(false);
      return;
    }

    try {
      const newDraft = await draftApi.createDraft("New draft content", userId);
      setDraft(newDraft);
      setContent(newDraft.content);
      setConflict(null);
      setShowRecycleBin(false);
      const updatedDrafts = await draftApi.getDraftsByUser(userId);
      setDrafts(updatedDrafts);
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to create draft");
    } finally {
      setLoading(false);
    }
  };

  // const handleUpdate = async (override = false) => {
  //   if (!draft) return;
  //   setLoading(true);
  //   setError(null);
  //   try {
  //     const result = await draftApi.saveDraftWithConflict(
  //       draft.id,
  //       content,
  //       draft.updated_at || "",
  //       override,
  //       userId || ""
  //     );
  //     setDraft({ ...draft, content, updated_at: result.lastUpdated });
  //     setConflict(null);
  //     if (userId) {
  //       const updatedDrafts = await draftApi.getDraftsByUser(userId);
  //       setDrafts(updatedDrafts);
  //     }
  //   } catch (e: any) {
  //     // כאן תופסים את הקונפליקט
  //     if (e.serverDraft) {
  //       const confirm = window.confirm("האם אתה בטוח כי ברצונך לדרוס את התוכן הקיים?");
  //       if (confirm) {
  //         await handleUpdate(true);
  //       } else {
  //         setConflict(e.serverDraft);
  //       }
  //     } else {
  //       setError(e?.error || e?.message || "Failed to update draft");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleUpdate = async (override = false) => {
    if (!draft) return;
    setLoading(true);
    setError(null);

    // אם זו טיוטה קיימת (לא חדשה) ועדיין לא בוצע override, שאל את המשתמש
    if (!override && draft.id) {
      const confirm = window.confirm("Are you sure you want to overwrite the existing content?");
      if (!confirm) {
        setLoading(false);
        return;
      }
      // אם המשתמש בחר לדרוס, המשך עם override=true
      override = true;
    }

    try {
      const result = await draftApi.saveDraftWithConflict(
        draft.id,
        content,
        draft.updated_at || "",
        override,
        userId || ""
      );
      setDraft({ ...draft, content, updated_at: result.lastUpdated });
      setConflict(null);
      if (userId) {
        const updatedDrafts = await draftApi.getDraftsByUser(userId);
        setDrafts(updatedDrafts);
      }
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to update draft");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!draft) return;
    setLoading(true);
    setError(null);
    try {
      await draftApi.deleteDraft(draft.id);
      setDraft(null);
      setContent("");
      setConflict(null);
      if (userId) {
        const updatedDrafts = await draftApi.getDraftsByUser(userId);
        setDrafts(updatedDrafts);
      }
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to delete draft");
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    if (!draft) return;
    setLoading(true);
    setError(null);
    try {
      const h = await draftApi.getDraftHistory(draft.id);
      setHistory(h);
      setShowRecycleBin(true);
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (versionId: number) => {
    if (!draft) return;
    setLoading(true);
    setError(null);
    try {
      await draftApi.restoreDraftFromVersion(draft.id, versionId);
      await handleSelectDraft(draft.id);
      setShowRecycleBin(false);
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to restore version");
    } finally {
      setLoading(false);
    }
  };

  // סל מחזור כללי - שליפת כל הגרסאות
  const loadUserRecycleBin = async () => {
    setLoading(true);
    setError(null);
    try {
      const versions = await draftApi.getMyVersions();
      setUserVersions(versions);
      setShowUserRecycleBin(true);
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to load recycle bin");
    } finally {
      setLoading(false);
    }
  };

  // שחזור גרסה כסוג טיוטה חדשה
  const handleRestoreAsNewDraft = async (versionId: number) => {
    setLoading(true);
    setError(null);
    try {
      const newDraft = await draftApi.restoreVersionAsNewDraft(versionId);
      setDraft(newDraft);
      setContent(newDraft.content);
      setShowUserRecycleBin(false);
      if (userId) {
        const updatedDrafts = await draftApi.getDraftsByUser(userId);
        setDrafts(updatedDrafts);
      }
    } catch (e: any) {
      setError(e?.error || e?.message || "Failed to restore as new draft");
    } finally {
      setLoading(false);
    }
  };

  // עיצוב רשימת סל מחזור כמו רשימת הטיוטות, כולל גלילה אופקית
  const recycleListStyle: React.CSSProperties = {
    maxHeight: "15.5rem",
    overflowY: "auto",
    direction: "rtl",
    scrollbarWidth: "thin",
    scrollbarColor: "#a3a3a3 #f3f3f3"
    // whiteSpace: "nowrap" // להסיר שורה זו
    // overflowX: "auto"    // להסיר שורה זו
  };
  return (
    <div className="flex max-w-[1400px] mx-auto mt-8 gap-6 font-sans bg-background rounded-xl shadow-lg p-4" style={{ minHeight: 700 }}>
      {/* Sidebar - Drafts list (on the left) */}
      <div className="w-[280px] bg-card rounded-lg shadow-md p-4 flex flex-col relative" style={{ minWidth: 220 }}>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold text-lg text-primary">My Drafts</h3>
          <button
            onClick={handleCreate}
            className="bg-primary text-primary-foreground px-3 py-1 rounded hover:bg-primary/90 text-xs shadow"
          >
            + New Draft
          </button>
        </div>
        <ul
          style={recycleListStyle}
          className="pr-1"
        >
          <style>
            {`
            ul::-webkit-scrollbar {
              width: 8px;
              height: 8px;
              background: #f3f3f3;
            }
            ul::-webkit-scrollbar-thumb {
              background: #a3a3a3;
              border-radius: 8px;
            }
            ul {
              scrollbar-width: thin;
              scrollbar-color: #a3a3a3 #f3f3f3;
            }
            ul {
              direction: rtl;
            }
            ul > li {
              direction: ltr;
            }
            ul::-webkit-scrollbar-track {
              background: #f3f3f3;
            }
            ul::-webkit-scrollbar {
              left: 0;
              right: auto;
            }
            `}
          </style>
          {drafts.map((d) => (
            <li
              key={d.id}
              className={`p-2 rounded cursor-pointer mb-1 transition-colors ${draft?.id === d.id
                  ? "bg-primary/20 font-bold text-primary"
                  : "hover:bg-muted"
                }`}
              onClick={() => handleSelectDraft(d.id)}
              style={{
                borderLeft: draft?.id === d.id ? "4px solid #6366f1" : "4px solid transparent",
                fontWeight: draft?.id === d.id ? 700 : 400,
                color: draft?.id === d.id ? "#6366f1" : undefined,
                transition: "background 0.2s, color 0.2s",
                background: "transparent"
              }}
            >
              {d.content.slice(0, 30) || "Empty draft"}
            </li>
          ))}
        </ul>
        {/* סל מחזור כללי - נפתח מתחת לכפתור */}
        <div className="relative">
          <button
            onClick={loadUserRecycleBin}
            className="mt-2 w-full bg-accent text-accent-foreground px-2 py-1 rounded hover:bg-accent/90 text-xs shadow"
          >
            Recycling bin
          </button>
          {showUserRecycleBin && (
            <div
              className="absolute left-0 right-0 z-20 mt-2 bg-card rounded-lg shadow-lg border p-3"
              style={{ top: "100%" }}
            >
              <h4 className="font-bold mb-2 text-primary text-sm">All My Deleted/Overwritten Drafts</h4>
              {userVersions.length === 0 && (
                <div className="text-muted-foreground text-xs mb-2">No deleted/overwritten drafts</div>
              )}
              <ul style={recycleListStyle} className="pr-1">
                <style>
                  {`
                  ul::-webkit-scrollbar {
                    width: 8px;
                    height: 8px;
                    background: #f3f3f3;
                  }
                  ul::-webkit-scrollbar-thumb {
                    background: #a3a3a3;
                    border-radius: 8px;
                  }
                  ul {
                    scrollbar-width: thin;
                    scrollbar-color: #a3a3a3 #f3f3f3;
                  }
                  ul {
                    direction: rtl;
                  }
                  ul > li {
                    direction: ltr;
                  }
                  ul::-webkit-scrollbar-track {
                    background: #f3f3f3;
                  }
                  ul::-webkit-scrollbar {
                    left: 0;
                    right: auto;
                  }
                  `}
                </style>
                {userVersions.map((v) => (
                  <li
                    key={v.id}
                    className="p-2 rounded cursor-pointer mb-1 transition-colors flex items-center hover:bg-muted"
                    style={{
                      borderLeft: "4px solid #6366f1",
                      fontWeight: 700,
                      color: "#6366f1",
                      background: "transparent"
                    }}
                  >
                    <span
                      className="text-xs flex-1 text-left"
                      style={{ whiteSpace: "normal", wordBreak: "break-word", direction: "ltr" }}
                    >
                      {v.content}
                    </span>
                    <button
                      onClick={() => handleRestoreAsNewDraft(v.id)}
                      className="text-xs text-primary underline ml-2"
                    >
                      Restore
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setShowUserRecycleBin(false)}
                className="mt-2 text-xs text-accent underline"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
      {/* Main - Edit area */}
      <div className="flex-1 bg-card rounded-lg shadow-md p-6 flex flex-col min-w-0">
        {loading && <div className="text-primary mb-2">Loading...</div>}
        {error && <div className="text-destructive mb-2">{error}</div>}
        {draft ? (
          <>
            <div className="rounded border border-muted bg-background mb-4 shadow-sm">
              <Editor
                onInit={(_, editor) => {
                  editorRef.current = editor;
                  editor.on('focus', () => {
                    const plainText = editor.getContent({ format: 'text' }).trim();
                    if (plainText === PLACEHOLDER_TEXT) {
                      editor.setContent('');
                    }
                  });
                  editor.on('blur', () => {
                    const plainText = editor.getContent({ format: 'text' }).trim();
                    if (!plainText) {
                      editor.setContent(`<p style="color:gray;">${PLACEHOLDER_TEXT}</p>`);
                    }
                  });
                  if (!content) {
                    editor.setContent(`<p style="color:gray;">${PLACEHOLDER_TEXT}</p>`);
                  } else {
                    editor.setContent(content);
                  }
                }}
                apiKey="7ev4soi0997irmucipkmkeekowwgph6dxlo3yrhhoonc2ojr"
                value={content}
                onEditorChange={(newContent) => setContent(newContent)}
                init={{
                  height: 600,
                  convert_urls: false,
                  menubar: true,
                  plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
                    'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'help', 'wordcount',
                    'emoticons', 'checklist', 'lineheight'
                  ],
                  toolbar: [
                    'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table |',
                    'align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat | code'
                  ],
                  file_picker_types: 'file image media',
                  content_style:
                    'body { font-family:Helvetica,Arial,sans-serif; font-size:14px; background: #f9fafb; }',
                }}
              />
            </div>
            <div className="flex gap-2 mb-4 mt-2 items-center">
              <button
                onClick={draft && draft.id ? () => handleUpdate() : handleCreate}
                className="bg-primary text-primary-foreground px-4 py-2 rounded hover:bg-primary/90 transition flex items-center gap-2 shadow"
              >
                {draft && draft.id ? (
                  <>
                    <span role="img" aria-label="update"></span> save
                  </>
                ) : (
                  <>
                    <span role="img" aria-label="save">💾</span> שמור
                  </>
                )}
              </button>
              <button
                onClick={handleDelete}
                className="bg-destructive/10 hover:bg-destructive/20 rounded px-2 py-1 transition"
                title="Delete draft"
              >
                <img src="/delete.png" alt="Delete" style={{ width: 32, height: "auto" }} />
              </button>
              <button
                onClick={loadHistory}
                disabled={!draft}
                className="bg-accent text-accent-foreground px-3 py-2 rounded hover:bg-accent/90 text-xs shadow"
                style={{ marginRight: 8 }}
              >
                Previous versions
              </button>
            </div>
            {conflict && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 mb-4 rounded shadow">
                <p className="font-semibold mb-2">
                  Conflict detected! Someone else updated the draft:
                </p>
                <pre className="overflow-x-auto text-xs bg-yellow-100 p-2 rounded">
                  {JSON.stringify(conflict, null, 2)}
                </pre>
                <button
                  onClick={() => handleUpdate(true)}
                  className="bg-primary text-primary-foreground px-3 py-1 rounded hover:bg-primary/90 transition mt-2 shadow"
                >
                  Force save and override
                </button>
              </div>
            )}
            <div className="text-muted-foreground text-sm mt-2">
              Last updated: {draft.updated_at}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-muted-foreground mb-4 text-lg">Select a draft or create a new one</div>
          </div>
        )}
        {/* Recycle Bin (per draft) */}
        {showRecycleBin && (
          <div className="mt-6 bg-background border rounded p-4 shadow">
            <h4 className="font-bold mb-2 text-primary">Recycle Bin (Version History)</h4>
            {history.length === 0 && <div className="text-muted-foreground">No previous versions</div>}
            <ul style={recycleListStyle} className="pr-1">
              <style>
                {`
                ul::-webkit-scrollbar {
                  width: 8px;
                  height: 8px;
                  background: #f3f3f3;
                }
                ul::-webkit-scrollbar-thumb {
                  background: #a3a3a3;
                  border-radius: 8px;
                }
                ul {
                  scrollbar-width: thin;
                  scrollbar-color: #a3a3a3 #f3f3f3;
                }
                ul {
                  direction: rtl;
                }
                ul > li {
                  direction: ltr;
                }
                ul::-webkit-scrollbar-track {
                  background: #f3f3f3;
                }
                ul::-webkit-scrollbar {
                  left: 0;
                  right: auto;
                }
                `}
              </style>
              {history.map((h) => (
                <li
                  key={h.id}
                  className="p-2 rounded cursor-pointer mb-1 transition-colors flex justify-between items-center hover:bg-muted"
                  style={{
                    borderLeft: "4px solid #6366f1",
                    fontWeight: 700,
                    color: "#6366f1",
                    background: "transparent"
                  }}
                >
                  <span
                    className="text-xs flex-1 text-left"
                    style={{ direction: "ltr", whiteSpace: "normal", wordBreak: "break-word" }}
                  >
                    {h.content}
                  </span>
                  <button
                    onClick={() => handleRestore(h.id)}
                    className="text-xs text-primary underline ml-2"
                  >
                    Restore
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowRecycleBin(false)}
              className="mt-2 text-xs text-accent underline"
            >
              Close Recycle Bin
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export default Draft;
//for commit
