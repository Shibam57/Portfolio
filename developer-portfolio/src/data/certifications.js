import { getAssetUrl } from "../utils/assetUrl";
const records = [
    {
        "id": "ibm-fullstack",
        "title": "Full Stack Development",
        "issuer": "IBM Career Education Program",
        "category": "Development",
        "issueDate": "March 2025",
        "duration": "100 hours",
        "project": "Learnify \u2013 Online Learning Platform",
        "description": "Project completion certificate for full stack development training.",
        "skills": [
            "Full Stack Development"
        ]
    },
    {
        "id": "ardent-python",
        "title": "Implementation of Algorithms Using Python",
        "issuer": "Ardent Computech Pvt. Ltd.",
        "category": "Programming",
        "issueDate": "July 15, 2024",
        "duration": "June 5 \u2013 July 15, 2024",
        "description": "Completed training in algorithm implementation.",
        "skills": [
            "Python",
            "Algorithms"
        ]
    },
    {
        "id": "apna-college-dsa",
        "title": "Alpha (DSA with Java)",
        "issuer": "Apna College",
        "category": "Programming",
        "description": "Certificate of completion for the Alpha course.",
        "skills": [
            "Java",
            "Data Structures",
            "Algorithms"
        ]
    },
    {
        "id": "asd-python",
        "title": "Python Programming",
        "issuer": "Academy of Skill Development",
        "category": "Programming",
        "issueDate": "December 31, 2023",
        "duration": "June \u2013 December 2023",
        "grade": "A",
        "description": "Completed Python Programming training with Grade A.",
        "skills": [
            "Python"
        ]
    },
    {
        "id": "nptel-cloud",
        "title": "Cloud Computing",
        "issuer": "NPTEL / IIT Kharagpur",
        "issueDate": "October 2025",
        "duration": "12 weeks (July–October 2025)",
        "publicCopy": true,
        "category": "Cloud",
        "description": "Completed the NPTEL Cloud Computing course. Public certificate copy with score details withheld.",
        "skills": [
            "IaaS",
            "PaaS",
            "SaaS",
            "Virtualization"
        ]
    }
];
export const certifications = records.map(c => ({ ...c, image: getAssetUrl("images/certificates/" + c.id + ".webp"), documentUrl: getAssetUrl("images/certificates/" + c.id + ".pdf") }));
