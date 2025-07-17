import React, { useEffect } from 'react';
import Select from 'react-select';
import DeleteIcon from '@mui/icons-material/Delete';
import { useForm } from 'react-hook-form';
import { useApplicationsDetailsByCohort } from '../../hooks/useUsers';
import {useAddParticipantsToEvent} from '../../hooks/useEvents'
import { useCohorts } from '../../hooks/useCohort';
import { ParticipantsCheckboxList } from '../../components/ParticipantsCheckboxList';
import { Button } from '../../components/UI/Button/button';

type FormValues = { userIds: string[], eventId: string };
type Props={
  cohortId:string;
  eventId:string;
}

export const AddParticipantsToEventForm: React.FC<Props> = ({cohortId,eventId}) => {
   const { data: participants, loading, error } = useApplicationsDetailsByCohort(cohortId!);
  const { addParticipants, isLoading, error: apiError, data: done } = useAddParticipantsToEvent(eventId);
  const { register, handleSubmit, watch, reset, setValue } = useForm<FormValues>({
    defaultValues: { userIds: [], eventId: eventId },
  });

  const selectedIds = watch('userIds');
 
  useEffect(() => {
    if (done) {
      reset();
    }
  }, [done, reset]);

  useEffect(() => {
    setValue('userIds', []);
  }, [ setValue]);

  const onSubmit = (vals: FormValues) => addParticipants(vals.eventId, vals.userIds);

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


      { participants &&
        <ParticipantsCheckboxList participants={participants} eventId={eventId} cohortId={cohortId} value={selectedIds} onChange={onCheckboxChange} />}

      <Button variant="default" size="default" type="submit" disabled={loading  || selectedIds.length === 0 || !cohortId} className="bg-primary hover:bg-primary/90 text-white w-full py-3 rounded-lg mt-3">
        {isLoading  ? 'adding…' : 'Add Selected'}
      </Button>

      {apiError && <p style={{ color: '#c00' }}>{apiError}</p>}
      {done && <p style={{ color: '#080' }}>Participants added successfully to the cohort!</p>}
    </form>
  );
};
