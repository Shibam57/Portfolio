import { getAssetUrl } from '../utils/assetUrl';
const records = [
    {
        "id": "hireloom",
        "title": "HireLoom",
        "category": "Full Stack",
        "description": "Full stack recruitment portal with role-based access for candidates, recruiters and administrators, resume uploads and application tracking.",
        "technologies": [
            "React",
            "Node.js",
            "MongoDB",
            "JWT",
            "Socket.IO",
            "Cloudinary"
        ],
        "liveUrl": "https://hireloom-frontend-ruup.onrender.com/",
        "repoUrl": null
    },
    {
        "id": "movieanime",
        "title": "MovieAnime",
        "category": "Full Stack",
        "description": "Movie and anime streaming platform with admin content management, dynamic search and Razorpay subscription integration.",
        "technologies": [
            "React",
            "Express",
            "MongoDB",
            "Razorpay"
        ],
        "liveUrl": "https://movieanimeuser.onrender.com",
        "repoUrl": null
    },
    {
        "id": "chatsapp",
        "title": "ChatsApp",
        "category": "Full Stack",
        "description": "Real-time messaging with online presence, media sharing and message editing.",
        "technologies": [
            "React",
            "Node.js",
            "MongoDB",
            "Socket.IO"
        ],
        "liveUrl": "https://chatsapp-chat.onrender.com",
        "repoUrl": null
    },
    {
        "id": "life-diary",
        "title": "Life Diary",
        "category": "Full Stack",
        "description": "Personal journaling application with authentication and private, user-scoped entry management.",
        "technologies": [
            "MERN",
            "JWT",
            "CRUD"
        ],
        "liveUrl": "https://daily-life-dairy-frontdairy.onrender.com",
        "repoUrl": null
    },
    {
        "id": "ecommerce",
        "title": "E-Commerce Website",
        "category": "Frontend",
        "description": "Responsive React storefront with reusable product and cart interface components.",
        "technologies": [
            "React",
            "CSS"
        ],
        "liveUrl": null,
        "repoUrl": null
    },
    {
        "id": "educational",
        "title": "Educational Website",
        "category": "Frontend",
        "description": "Educational website showcased as a frontend development project.",
        "technologies": [
            "Frontend"
        ],
        "liveUrl": null,
        "repoUrl": null
    },
    {
        "id": "coffee-house",
        "title": "Coffee House",
        "category": "Frontend",
        "description": "Responsive coffee shop website with interactive UI and navigation.",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "liveUrl": null,
        "repoUrl": null
    },
    {
        "id": "youtube-clone",
        "title": "YouTube Clone",
        "category": "Frontend",
        "description": "Forked learning project exploring a video API, search and responsive playback layouts. Original upstream attribution should be added before publication.",
        "technologies": [
            "React",
            "Video API"
        ],
        "liveUrl": null,
        "repoUrl": null
    }
];
export const projects = records.map(p => ({ ...p, image: getAssetUrl('images/projects/' + p.id + '.webp') || getAssetUrl('images/projects/' + p.id + '-cover.webp'), imageType: getAssetUrl('images/projects/' + p.id + '.webp') ? 'Screenshot' : 'Illustrative cover' }));
