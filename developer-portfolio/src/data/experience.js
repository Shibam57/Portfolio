export const experience = [
    {
        "id": "excedence",
        "type": "employment",
        "role": "Associate Academic Researcher",
        "organization": "Excedence",
        "startDate": "April 2026",
        "endDate": "Present",
        "current": true,
        "location": "Kolkata, India",
        "description": "Technical research, structured problem-solving and accurate documentation.",
        "responsibilities": [
            "Conduct technical research and analyze information.",
            "Prepare accurate technical documentation, reports and deliverables."
        ],
        "skills": [
            "Research",
            "Documentation",
            "Problem Solving"
        ]
    },
    {
        "id": "ibm",
        "type": "training",
        "role": "Full Stack Development Trainee",
        "organization": "IBM Career Education Program",
        "endDate": "March 2025",
        "duration": "100 hours",
        "description": "Completed training on full stack development with Learnify \u2013 Online Learning Platform.",
        "skills": [
            "Full Stack Development"
        ]
    },
    {
        "id": "ardent",
        "type": "training",
        "role": "Python Algorithms Trainee",
        "organization": "Ardent Computech Pvt. Ltd.",
        "startDate": "June 2024",
        "endDate": "July 2024",
        "description": "Implementation of algorithms using Python.",
        "skills": [
            "Python",
            "Algorithms"
        ]
    },
    {
        "id": "asd",
        "type": "training",
        "role": "Python Programming Trainee",
        "organization": "Academy of Skill Development",
        "startDate": "June 2023",
        "endDate": "December 2023",
        "description": "Python Programming training completed with Grade A.",
        "skills": [
            "Python"
        ]
    }
];
export const professionalExperience = experience.filter(x => x.type === 'employment');
export const trainingExperience = experience.filter(x => x.type === 'training');
