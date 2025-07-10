export enum typeDonation{
    "one-time",
    "recurring"
}

export enum statusDonation{
    "success",
    "failed",
    "In progress"}

export interface AddDonation {
     donor_email?:string,
    donor_name?:string,
    amount:number,
    currency:string,
    type:typeDonation,
    metadata?:string,
    is_anonymous?:boolean
}
export interface Donation {
    donation_id: string;
    donor_id:number;
    amount: number;
    currency: string;
    type: typeDonation;
    timestamp: Date;
    payment_provider_id?: string;
    metadata?: string;
    status: statusDonation;
    created_at: Date;
}

export interface Donor {
    is_anonymous: boolean;
    donor_id: number;
    donor_email?: string;
    donor_name?: string;
    created_at: Date;
    updated_at: Date;
}