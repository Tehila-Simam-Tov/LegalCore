import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useUsers, useAddParticipants } from '../../hooks/useUsers';
import { useCohorts } from '../../hooks/useCohort';
import { UserCheckboxList } from '../../components/UserCheckboxList';

type FormValues = { userIds: string[], cohortId: string };
type Props = { cohorts: { id: string; name: string }[] };

export const AddParticipantsForm = () => {
  const { data: users, loading, error } = useUsers();
  const { data: cohorts, loading: loadCohorts, error: errorCohorts } = useCohorts();
  const { addParticipants, isLoading, error: apiError, data: done } = useAddParticipants();
  const { register, handleSubmit, watch, reset, setValue } = useForm<FormValues>({
    defaultValues: { userIds: [], cohortId: '' },
  });

  const selectedIds = watch('userIds');
  const selectedCohortId = watch('cohortId');

  useEffect(() => {
    if (done) {
      reset();
    }
  }, [done, reset,selectedCohortId]);

  useEffect(() => {
  // Reset the selected userIds when the selected cohort changes
  setValue('userIds', []);
}, [selectedCohortId, setValue]);


  const onSubmit = (vals: FormValues) => addParticipants(vals.cohortId, vals.userIds);

  //handle checking a user
  const onCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;
    const currentIds = watch('userIds');

    const updatedIds = checked
      ? [...currentIds, value]
      : currentIds.filter(id => id !== value);

    setValue('userIds', updatedIds);
  };

  if (loading) return <p>Loading users…</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h2>Add participants to Cohort</h2>
      <label></label>

      <label htmlFor="cohortId">*Select Cohort:</label>
      <select
        id="cohortId"
        {...register('cohortId', { required: true })}
        style={{ padding: '0.5rem', fontSize: '1rem', width: '100%',color:'#0f2c4d' }} // עיצוב לבחירת הקבוצה
      >
        <option value="">Select a cohort</option>
        {cohorts && cohorts.map(cohort => (
          <>
          {cohort.isActive?(
          <option key={cohort.id} value={cohort.id}>
            {cohort.name}
          </option>):
          (<option key={cohort.id} value={cohort.id} disabled={true} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }} >
            {cohort.name} 🗑️ archived
          </option>)}
          </>
        ))}
      </select>

      {selectedCohortId&&users&& 
      <UserCheckboxList users={users} cohortId={selectedCohortId} value={selectedIds} onChange={onCheckboxChange} />}

      <button
        type="submit"
        disabled={isLoading || loadCohorts || selectedIds.length === 0 || !selectedCohortId}
        style={{
          padding: '0.75rem',
          fontSize: '1rem',
          backgroundColor: '#ff338f',
          color: '#fff',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
          marginTop: '1rem', 
        }}
      >
        {isLoading || loadCohorts ? 'adding…' : 'Add Selected'}
      </button>

      {apiError && <p style={{ color: '#c00' }}>{apiError}</p>}
      {done && <p style={{ color: '#080' }}>Participants added successfully to the cohort!</p>}
    </form>
  );
};
