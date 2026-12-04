import { SiReact, SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiNodedotjs, SiExpress, SiSocketdotio, SiMongodb, SiMysql, SiRedis, SiPython, SiGit, SiGithub, SiPostman, SiCloudinary, SiRazorpay, SiJsonwebtokens } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbBrandVscode } from 'react-icons/tb';
import { MonitorSmartphone, Cable, KeyRound, ShieldCheck, Users, Radio, Database, Workflow, Layers3, Network, Binary, Cloud, Server, Package, AppWindow, Code2 } from 'lucide-react';
const entries = {
 'react.js': [SiReact, '#61dafb'], javascript: [SiJavascript, '#f7df1e'], html5: [SiHtml5, '#ff784f'], css3: [SiCss3, '#42a5ff'], 'tailwind-css': [SiTailwindcss, '#38bdf8'], 'responsive-design': [MonitorSmartphone, '#a78bfa'],
 'node.js': [SiNodedotjs, '#83cd29'], 'express.js': [SiExpress, '#e2e8f0'], 'rest-apis': [Cable, '#38bdf8'], jwt: [SiJsonwebtokens, '#f472b6'], authentication: [KeyRound, '#fbbf24'], authorization: [ShieldCheck, '#34d399'], rbac: [Users, '#a78bfa'], 'socket.io': [SiSocketdotio, '#e2e8f0'], websockets: [Radio, '#22d3ee'], crud: [Database, '#60a5fa'], mvc: [Workflow, '#c084fc'],
 mongodb: [SiMongodb, '#4ade80'], mysql: [SiMysql, '#38bdf8'], redis: [SiRedis, '#ff6464'], java: [FaJava, '#f59e0b'], python: [SiPython, '#60a5fa'], git: [SiGit, '#fb7957'], github: [SiGithub, '#e2e8f0'], postman: [SiPostman, '#ff8a50'], 'vs-code': [TbBrandVscode, '#38bdf8'], cloudinary: [SiCloudinary, '#818cf8'], 'razorpay-api': [SiRazorpay, '#60a5fa'], 'mern-stack': [Layers3, '#34d399'], 'data-structures': [Network, '#c084fc'], algorithms: [Binary, '#fbbf24'], 'cloud-computing': [Cloud, '#38bdf8'], iaas: [Server, '#67e8f9'], paas: [Package, '#a78bfa'], saas: [AppWindow, '#f472b6'],
};
export function getSkillIcon(id) { return entries[id] || [Code2, '#b794ff']; }
