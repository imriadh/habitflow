import { useState } from "react";
import * as aiService from "../../services/aiService";

export function useHabitCoach() {
  const [tip, setTip] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function askCoach(habitTitle, recentCompletions) {
    setLoading(true);
    setError("");
    setTip("");
    
    try {
      const response = await aiService.getHabitTip(habitTitle, recentCompletions);
      setTip(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function clearTip() {
    setTip("");
    setError("");
  }

  return { tip, loading, error, askCoach, clearTip };
}