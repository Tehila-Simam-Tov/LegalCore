import { Router } from "express";
import {
    addDonation, getAllDonations, getDonationsByDonor, getDonors, getDonorByEmail,
    updateDonation, deleteDonation, updateDonor
} from "../controllers/donationsController";

import express from 'express';
// import { sendDonationReceipt } from '../controllers/donationController';
import handleSendReceipt from '../routes/receiptRoutes'
const DonationRoute = Router();

//  DonationRoute.post('/receipt', sendDonationReceipt);
DonationRoute.post('/receipt', handleSendReceipt);
DonationRoute.post('/add', addDonation);
DonationRoute.get('/getAllDonations', getAllDonations);
DonationRoute.get('/getDonationByDonorEmail/:donor_email', getDonationsByDonor);
DonationRoute.get('/getAllDonors', getDonors);
DonationRoute.get('/getDonorByEmail/:donor_email', getDonorByEmail);
DonationRoute.put('/updateDonation/:donation_id', updateDonation);
DonationRoute.delete('/deleteDonation/:donation_id', deleteDonation);
DonationRoute.put('/updateDonor/:donor_email', updateDonor);
export default DonationRoute;


