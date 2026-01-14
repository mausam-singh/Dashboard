import { db } from '../firebase';
import { collection, getDocs, query } from 'firebase/firestore';
export async function checkForSimilarIssues(newTitle) {
    try {

        const issuesRef = collection(db, "issues");
        const q = query(issuesRef);
        const querySnapshot = await getDocs(q);
        const similarIssues = [];
        querySnapshot.forEach((doc) => {
            const existingIssue = doc.data();
            const existingTitle = existingIssue.title;
            if (existingTitle.toLowerCase().includes(newTitle.toLowerCase()) ||
                newTitle.toLowerCase().includes(existingTitle.toLowerCase())) {
                similarIssues.push(existingTitle);
            }
        });

        return similarIssues;

    } catch (error) {
        console.error("Error checking for similarity:", error);
        return [];
    }
}