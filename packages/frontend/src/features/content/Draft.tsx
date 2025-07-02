import React, { useEffect, useState, useRef } from "react";
import { apiService } from "../../services/api";

const DRAFT_ID = 1234;
const LOCAL_STORAGE_KEY = `draft_${DRAFT_ID}`;

const Draft: React.FC = () => {
  const [content, setContent] = useState("");
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toISOString());
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error" | "conflict">("idle");
  const [conflictData, setConflictData] = useState<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // On first load, load draft from localStorage only
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setContent(parsed.content);
      setLastUpdated(parsed.lastUpdated);
    }
    
  }, []);

  // Auto save to localStorage every 30 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ content, lastUpdated: new Date().toISOString() })
      );
    }, 30000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [content]);

  // Manual saving to server
  const manualSaveDraft = async () => {
    if (!content.trim()) {
      setSaveStatus("error");
      alert("It's not possible to save an empty draft");
      return;
    }
    setSaveStatus("saving");
    try {
      const res = await apiService.saveDraft(DRAFT_ID, content, lastUpdated);
      setSaveStatus("saved");
      setLastUpdated(res.lastUpdated || new Date().toISOString());
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      setConflictData(null);
    } catch (error: any) {
      if (error.response && error.response.status === 409) {
        setConflictData(error.response.data.serverDraft);
        setSaveStatus("conflict");
      } else {
        setSaveStatus("error");
      }
    }
  };

  // Override draft on server in case of conflict
  const overwriteDraft = async () => {
    if (!content.trim()) {
      setSaveStatus("error");
      alert("It's not possible to save an empty draft");
      return;
    }
    setSaveStatus("saving");
    try {
      const res = await apiService.saveDraft(DRAFT_ID, content, lastUpdated, true);
      setSaveStatus("saved");
      setConflictData(null);
      setLastUpdated(res.lastUpdated || new Date().toISOString());
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch {
      setSaveStatus("error");
    }
  };

  // Load server draft in case of conflict
  const loadServerDraft = () => {
    if (conflictData) {
      setContent(conflictData.content);
      setLastUpdated(conflictData.lastUpdated || new Date().toISOString());
      setConflictData(null);
      setSaveStatus("idle");
    }
  };

  return (
    <div>
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        rows={10}
        cols={60}
        placeholder=""
      />
      <div style={{ margin: "10px 0" }}>
        <button onClick={manualSaveDraft}>Save</button>
        {saveStatus === "saving" && <span>saving...</span>}
        {saveStatus === "saved" && <span style={{ color: "green" }}>Saved successfully</span>}
        {saveStatus === "error" && <span style={{ color: "red" }}>An error occurred while saving.</span>}
      </div>
      {saveStatus === "conflict" && conflictData && (
        <div style={{ border: "1px solid orange", padding: 10, marginTop: 10 }}>
          <b>קונפליקט!</b>There is a new version on the server<br />
          <button onClick={overwriteDraft}>Save anyway(Override)</button>
          <button onClick={loadServerDraft}>Load from server</button>
        </div>
      )}
      <div style={{ fontSize: "0.9em", color: "#888" }}>
      Automatic saving to localStorage every 30 seconds
      </div>
    </div>
  );
};

export default Draft;