import React, { useEffect } from 'react';
import Select from 'react-select';
import DeleteIcon from '@mui/icons-material/Delete';
import { useForm } from 'react-hook-form';
import { useUsers, useAddParticipants } from '../../hooks/useUsers';
import { useCohorts } from '../../hooks/useCohort';
import { UserCheckboxList } from '../../components/UserCheckboxList';
import { Button } from '../../components/UI/Button/button';

type FormValues = { userIds: string[], cohortId: string };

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
  }, [done, reset]);

  useEffect(() => {
    setValue('userIds', []);
  }, [selectedCohortId, setValue]);

  const onSubmit = (vals: FormValues) => addParticipants(vals.cohortId, vals.userIds);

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

  const options = cohorts?.map(cohort => ({
    value: cohort.id,
    label: (
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <span>{cohort.name}</span>
        {!cohort.isActive && <span>archived <DeleteIcon /></span>}
      </div>
    ),
    isDisabled: !cohort.isActive,
  })) || [];

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 480, margin: '2rem auto' }}>
      <h2>Add participants to Cohort</h2>
      <label htmlFor="cohortId">*Select Cohort:</label>

      <Select
        id="cohortId"
        options={options}
        onChange={(selectedOption) => setValue('cohortId', selectedOption?.value || '')}
        styles={{
          control: (provided) => ({
            ...provided,
            display: 'flex',
            borderColor: '#ccc',
            '&:hover': {
              borderColor: '#888',
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            color: 'rgb(15 44 77)', 
          }),
          option: (provided, state) => ({
            ...provided,
            display: 'flex',
            justifyContent: 'space-between',
            backgroundColor: state.isFocused ? '#e0e0e0' : '#fff', 
            color: '#333', 
            '&:active': {
              backgroundColor: '#c0c0c0', 
            },
          }),
        }}
      />


      {selectedCohortId && users &&
        <UserCheckboxList users={users} cohortId={selectedCohortId} value={selectedIds} onChange={onCheckboxChange} />}

      <Button variant="default" size="default" type="submit" disabled={isLoading || loadCohorts || selectedIds.length === 0 || !selectedCohortId} className="bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg mt-3">
        {isLoading || loadCohorts ? 'adding…' : 'Add Selected'}
      </Button>

      {apiError && <p style={{ color: '#c00' }}>{apiError}</p>}
      {done && <p style={{ color: '#080' }}>Participants added successfully to the cohort!</p>}
    </form>
  );
};
