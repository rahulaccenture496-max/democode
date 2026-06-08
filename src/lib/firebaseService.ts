import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  query,
  orderBy,
  Timestamp,
  onSnapshot,
  QuerySnapshot,
  DocumentData
} from "firebase/firestore";
import { db } from "./firebase";

export interface FollowUp {
  id: string;
  note: string;
  date: string;
  author: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  message?: string;
  date: string;
  status: 'new' | 'contacted' | 'converted' | 'lost';
  source: string;
  followUps?: FollowUp[];
}

const LEADS_COLLECTION = "leads";

// Add a new lead
export const addLead = async (leadData: Omit<Lead, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, LEADS_COLLECTION), {
      ...leadData,
      createdAt: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding lead:", error);
    return { success: false, error };
  }
};

// Get all leads
export const getAllLeads = async (): Promise<Lead[]> => {
  try {
    const q = query(collection(db, LEADS_COLLECTION), orderBy("date", "desc"));
    const querySnapshot = await getDocs(q);
    const leads: Lead[] = [];

    querySnapshot.forEach((doc) => {
      leads.push({
        id: doc.id,
        ...doc.data() as Omit<Lead, 'id'>
      });
    });

    return leads;
  } catch (error) {
    console.error("Error getting leads:", error);
    return [];
  }
};

// Subscribe to real-time lead updates
export const subscribeToLeads = (
  callback: (leads: Lead[]) => void,
  onError?: (error: Error) => void
) => {
  try {
    const q = query(collection(db, LEADS_COLLECTION), orderBy("date", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot: QuerySnapshot<DocumentData>) => {
        const leads: Lead[] = [];
        querySnapshot.forEach((doc) => {
          leads.push({
            id: doc.id,
            ...doc.data() as Omit<Lead, 'id'>
          });
        });
        callback(leads);
      },
      (error) => {
        console.error("Error in leads subscription:", error);
        if (onError) onError(error);
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error("Error subscribing to leads:", error);
    return () => {};
  }
};

// Update lead status
export const updateLeadStatus = async (
  leadId: string,
  status: Lead['status']
) => {
  try {
    const leadRef = doc(db, LEADS_COLLECTION, leadId);
    await updateDoc(leadRef, { status });
    return { success: true };
  } catch (error) {
    console.error("Error updating lead status:", error);
    return { success: false, error };
  }
};

// Add follow-up to a lead
export const addFollowUpToLead = async (
  leadId: string,
  followUp: FollowUp
) => {
  try {
    const leadRef = doc(db, LEADS_COLLECTION, leadId);
    const leadDoc = await getDocs(query(collection(db, LEADS_COLLECTION)));
    const leadData = leadDoc.docs.find(d => d.id === leadId)?.data();

    const existingFollowUps = (leadData?.followUps || []) as FollowUp[];
    const updatedFollowUps = [...existingFollowUps, followUp];

    await updateDoc(leadRef, {
      followUps: updatedFollowUps
    });

    return { success: true };
  } catch (error) {
    console.error("Error adding follow-up:", error);
    return { success: false, error };
  }
};

// Fallback: Use localStorage if Firebase is not configured or fails
export const useLocalStorageFallback = () => {
  const isConfigured =
    import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_API_KEY !== "demo-api-key";

  return !isConfigured;
};
