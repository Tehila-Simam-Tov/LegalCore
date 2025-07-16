import React, { useState, useEffect } from 'react';
import { AddParticipantsForm } from '../features/accelerator/AddParticipantsForm';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faPencilAlt } from '@fortawesome/free-solid-svg-icons';
// import CohortList from '../components/CohortList';
// import { Cohort } from '@base-project/shared';
import {Button} from '../components/UI/Button/button'
import { Cohort } from '@base-project/shared';
import { CreateCohortForm } from '../features/accelerator/CreateCohortForm';


import CohortList from '../components/CohortList';



const Accelerator = () => {
    // const [cohorts, setCohorts] = useState<Cohort[]>([]);
    // const [cohortsLoading, setCohortsLoading] = useState(true);
    // const [cohortsError, setCohortsError] = useState<string | null>(null);

    // React.useEffect(() => {
    //     const loadCohorts = async () => {
    //         setCohortsLoading(true);
    //         setCohortsError(null);
    //         try {
    //             const res = await require('../services/api').apiService.getCohorts();
    //             setCohorts(res.data.items || []);
    //         } catch (err) {
    //             setCohortsError('Failed to load cohorts');
    //         } finally {
    //             setCohortsLoading(false);
    //         }
    //     };
    //     loadCohorts();
    // }, []);
    const [isCohortFormOpen, setIsCohortFormOpen] = useState(false);
    const [isParticipantsFormOpen, setIsParticipantsFormOpen] = useState(false);
    const [createdCohort, setCreatedCohort] = useState<Cohort | null>(null);

    
    // Pencil icon modal logic
    const [showUpdateModal, setShowUpdateModal] = useState(false);
    const [cohorts, setCohorts] = useState<Cohort[]>([]);
    const [cohortsLoading, setCohortsLoading] = useState(true);
    const [cohortsError, setCohortsError] = useState<string | null>(null);

    // Fetch cohorts ONCE on page load
    useEffect(() => {
        let mounted = true;
        const loadCohorts = async () => {
            setCohortsLoading(true);
            setCohortsError(null);
            try {
                const res = await require('../services/api').apiService.getCohorts();
                if (mounted) setCohorts(res.data.items || []);
            } catch (err) {
                if (mounted) setCohortsError('Failed to load cohorts');
            } finally {
                if (mounted) setCohortsLoading(false);
            }
        };
        loadCohorts();
        return () => { mounted = false; };
    }, []);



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
            {/* Pencil icon button - right side, vertically centered */}
            <button
                className="inline-flex items-center justify-center ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-16 rounded-md px-6"
                style={{
                    position: 'fixed',
                    top: '50%',
                    right: 32,
                    transform: 'translateY(-50%)',
                    zIndex: 1100,
                    cursor: 'pointer',
                }}
                onClick={() => setShowUpdateModal(true)}
                aria-label="Update Cohorts"
                data-state="closed"
            >
                <FontAwesomeIcon icon={faPencilAlt} size="2x" className="text-white" />
            </button>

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

            {isCohortFormOpen && <CreateCohortForm onSuccess={setCreatedCohort}  />} {/* show the form if isCohortFormOpen*/}

            {isParticipantsFormOpen && <AddParticipantsForm  />} {/* show the form if isParticipantFormOpen*/}

            {/* Cohort Modal */}
            {showUpdateModal && (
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
                        loading={false}
                        error={cohortsError}
                        onClose={() => setShowUpdateModal(false)}
                        onRefresh={async (updatedCohort) => {
                            // Update cached state instantly
                            if (updatedCohort) {
                                setCohorts(prev => prev.map(c => c.id === updatedCohort.id ? updatedCohort : c));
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
