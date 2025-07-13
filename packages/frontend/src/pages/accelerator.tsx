import React, { useState } from 'react';
// import { CohortWizardPage } from './CohortWizardPage';
import { AddParticipantsForm } from '../features/accelerator/AddParticipantsForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import {Button} from '../components/UI/Button/button'
import { Cohort } from '@base-project/shared';
import { CreateCohortForm } from '../features/accelerator/CreateCohortForm';
import EventModal from '../features/event/EventModal';
import CohortList from '../components/CohortList';

const Accelerator = () => {
    const [isCohortFormOpen, setIsCohortFormOpen] = useState(false);
    const [isParticipantsFormOpen, setIsParticipantsFormOpen] = useState(false);
    const [createdCohort, setCreatedCohort] = useState<Cohort | null>(null);
    const [isModalOpen, setModalOpen] = useState(false);

    //open or close add cohort form
    const toggleCohortForm = () => {
        setIsCohortFormOpen(!isCohortFormOpen);
    };

    //open or close add participants form
    const toggleAddParticipantsForm=()=>{
        setIsParticipantsFormOpen(!isParticipantsFormOpen)
    }
    return (
        <>
        <main className="flex-1 pt-32 pb-1 px-6 container mx-auto"></main>
        <div>
            <h1>accelerator</h1>
                
            {isCohortFormOpen ? 
            <Button variant="default" size="default" onClick={toggleCohortForm}>
                <FontAwesomeIcon icon={faMinus} /> close cohort form
            </Button> : 
            <Button onClick={toggleCohortForm}>
                <FontAwesomeIcon icon={faPlus} /> create cohort
            </Button>
            }

            {isParticipantsFormOpen ? 
            <Button variant="default" size="default" onClick={toggleAddParticipantsForm}>
                <FontAwesomeIcon icon={faMinus} /> close add participants form
            </Button> : 
            <Button onClick={toggleAddParticipantsForm}>
                <FontAwesomeIcon icon={faPlus} /> add participants to cohort
            </Button>
            }

            <Button variant="default" size="default" onClick={() => setModalOpen(true)}>Access Past Events Recordings</Button>
            {isModalOpen&&<EventModal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
            />}

            {isCohortFormOpen && <CreateCohortForm onSuccess={setCreatedCohort}  />} {/* show the form if isCohortFormOpen*/}

            {isParticipantsFormOpen && <AddParticipantsForm  />} {/* show the form if isParticipantFormOpen*/}
     <CohortList/>
     </div>
        </>
    );
};

export default Accelerator;
