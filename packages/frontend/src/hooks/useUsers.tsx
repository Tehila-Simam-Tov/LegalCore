import { useState, useEffect,useCallback } from 'react';
import { User } from '@base-project/shared/src';
import { fetchUsers,addParticipantsToCohort } from '../services/participantService';

//fetch users
export function useUsers() {
  const [data, setData] = useState<User[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetchUsers()
      .then(users => setData(users))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

//add participants ro a cohort by users ids and cohort id
export function useAddParticipants() {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<boolean>(false);

  const addParticipants = useCallback(async (cohortId: string, userIds: string[]) => {
    setLoading(true);
    setError(null);
    try {
    await addParticipantsToCohort(cohortId, userIds);
      setData(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { addParticipants, isLoading, error, data };
}
