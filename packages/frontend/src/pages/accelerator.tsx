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
    const [cohorts, setCohorts] = useState<Cohort[]>([]);
    const [cohortsLoading, setCohortsLoading] = useState(true);
    const [cohortsError, setCohortsError] = useState<string | null>(null);

    React.useEffect(() => {
        const loadCohorts = async () => {
            setCohortsLoading(true);
            setCohortsError(null);
            try {
                const res = await require('../services/api').apiService.getCohorts();
                setCohorts(res.data.items || []);
            } catch (err) {
                setCohortsError('Failed to load cohorts');
            } finally {
                setCohortsLoading(false);
            }
        };
        loadCohorts();
    }, []);
    const [isCohortFormOpen, setIsCohortFormOpen] = useState(false);
    const [isParticipantsFormOpen, setIsParticipantsFormOpen] = useState(false);
    const [createdCohort, setCreatedCohort] = useState<Cohort | null>(null);
    const [isModalOpen, setModalOpen] = useState(false); // for EventModal only
    const [isCohortModalOpen, setCohortModalOpen] = useState(false); // for CohortList modal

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

     {/* Lucide Pencil-Line Button Modal Trigger - right side, vertically centered */}
     <button
         className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none border border-input bg-background hover:bg-accent hover:text-accent-foreground h-16 rounded-md px-6"
         style={{
             position: 'fixed',
             top: '50%',
             right: 32,
             transform: 'translateY(-50%)',
             zIndex: 1100,
             cursor: 'pointer',
         }}
         onClick={() => setCohortModalOpen(true)}
         aria-label="Update Cohorts"
         data-state="closed"
     >
         <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil-line text-white" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path><path d="m15 5 3 3"></path></svg>
     </button>

     {/* Cohort Modal */}
     {isCohortModalOpen && (
         <div
             style={{
                 position: 'fixed',
                 top: 0,
                 left: 0,
                 width: '100vw',
                 height: '100vh',
                 background: 'rgba(0,0,0,0.4)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 zIndex: 1000,
             }}
         >
             <CohortList
                 cohorts={cohorts}
                 loading={cohortsLoading}
                 error={cohortsError}
                 onClose={() => setCohortModalOpen(false)}
                 onRefresh={async (updatedCohort) => {
                     // Update cached state instantly
                     if (updatedCohort) {
                         setCohorts(prev => prev.map(c => c.id === updatedCohort.id ? updatedCohort : c));
                         // Do not show loading indicator for instant update
                         setCohortsLoading(false);
                     }
                     // Refetch in background for consistency
                     try {
                         const res = await require('../services/api').apiService.getCohorts();
                         setCohorts(res.data.items || []);
                     } catch (err) {
                         setCohortsError('Failed to load cohorts');
                     }
                 }}
             />
         </div>
     )}
     </div>
        </>
    );
};

export default Accelerator;
