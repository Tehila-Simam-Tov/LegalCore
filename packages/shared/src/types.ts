export interface Item {
    id: string;
    name: string;
    type: string;
    amount: number;
  }
  
  export interface CreateItemRequest {
    name: string;
    type: string;
    amount: number;
  }
  
  export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
  }
  
  export type ItemsResponse = ApiResponse<Item[]>;
  export type ItemResponse = ApiResponse<Item>;




//For Accelerator:

import {
  Cohort,
  CohortEvent,
  AcceleratorApplication,
InterviewSlot} from './models'


export interface PaginatedResponse<T> {
  items: T[]
  total: number
}

// Accelerator
export type ApplicationResponse     = ApiResponse<AcceleratorApplication>
export type ApplicationsResponse    = ApiResponse<PaginatedResponse<AcceleratorApplication>>

// Cohort
export type CohortResponse          = ApiResponse<Cohort>
export type CohortsResponse         = ApiResponse<PaginatedResponse<Cohort>>

// CohortEvent
export type EventResponse           = ApiResponse<CohortEvent>
export type EventsResponse          = ApiResponse<PaginatedResponse<CohortEvent>>

// InterviewSlot
export type InterviewSlotResponse   = ApiResponse<InterviewSlot>
export type InterviewSlotsResponse  = ApiResponse<PaginatedResponse<InterviewSlot>>
