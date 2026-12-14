import { z } from "zod";

const short = z.string().trim().min(1).max(200);
const url = z.string().max(2000).refine(v => { try { const u = new URL(v); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; } }, "Use a complete HTTPS link.");
const image = z.string().max(2000).refine(v => !v || /^\/(images|api\/media)\/[a-zA-Z0-9._-]+$/.test(v) || (()=>{try{return new URL(v).protocol === "https:"}catch{return false}})(), "Use an HTTPS image link or upload an image.");
export const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  title: short, subtitle: short, category: z.enum(["Web & mobile", "Mobile app", "Website"]),
  description: z.string().trim().min(1).max(3000),
  role: short, tools: z.string().max(300), year: z.string().max(20),
  cover: image, detailImage: image, behance: url, tags: z.array(short).max(8),
  focus: z.array(z.object({title:short, description:z.string().max(1200)})).max(8),
  published: z.boolean(),
});
export const contentSchema = z.object({
  profile: z.object({
    name: short, shortName: short, title: short, location: short,
    headline: short, headlineAccent: short, intro: z.string().min(1).max(1000),
    aboutTitle: short, about: z.string().min(1).max(2500),
    availability: short, available: z.boolean(), portrait:image,
    email:z.string().email().max(254), phone:z.string().regex(/^\+?[\d ()-]{7,25}$/),
    education:short, institution:short, certification:short, additionalCertifications:z.string().max(2000).default("Complete Product Design Bootcamp — ZTM"),
    contactTitle:short, contactDescription:z.string().max(600),
  }),
  projects:z.array(projectSchema).max(40).refine(p=>new Set(p.map(x=>x.id)).size===p.length,"Project slugs must be unique."),
  services:z.array(z.object({title:short,description:z.string().max(600)})).max(8),
  process:z.array(z.object({title:short,description:z.string().max(600)})).max(30),
  socials:z.array(z.object({label:short,url})).max(15),
});
export type Content = z.infer<typeof contentSchema>;
export type Project = z.infer<typeof projectSchema>;
export const defaultContent:Content = {
  profile:{
    name:"Md. Nasim Taif",shortName:"Nasim Taif",title:"UX Engineer & Product Strategist",location:"Dhaka, Bangladesh",
    headline:"Thoughtful design.",headlineAccent:"Meaningful experiences.",
    intro:"I’m Nasim, a UX Engineer and Product Strategist turning complex ideas into clear, intuitive digital products that work for people and businesses.",
    aboutTitle:"An engineer’s mindset. A strategist’s curiosity.",
    about:"I’m a UX Engineer and Product Strategist with a BSc in Computer Science & Engineering from North South University. I connect user needs, product strategy, and technical thinking to shape digital products that are useful, feasible, and ready to grow.\n\nFrom defining the right problem to refining the smallest interaction, I care about making websites and apps feel clear, purposeful, and considered.",
    availability:"Available for freelance & full-time",available:true,portrait:"/images/nasim.jpg",
    email:"mdnasimtaif@gmail.com",phone:"+8801410008914",education:"BSc in Computer Science & Engineering",institution:"North South University",certification:"Google-certified UX Designer",additionalCertifications:"Complete Product Design Bootcamp — ZTM",
    contactTitle:"Have something in mind?",contactDescription:"Let’s turn your idea into an experience people love to use. Reach out for a project, a collaboration, or just a conversation.",
  },
  projects:[
    {id:"nishchinto",title:"Nishchinto",subtitle:"A little more confidence in every purchase.",category:"Web & mobile",description:"An e-commerce app and website designed to make online shopping in Bangladesh clearer and more reassuring. Nishchinto brings pricing, delivery, warranty, and return information into the shopping journey, helping people make informed decisions.",role:"UX Engineer & Product Strategist",tools:"Figma, Photoshop, Illustrator",year:"2026",cover:"/images/nishchinto.jpg",detailImage:"/images/nishchinto-detail.jpg",behance:"https://www.behance.net/gallery/257455743/Nishchinto-E-commerce-App-Website-UIUX-Case-Study",tags:["E-commerce","UX research","Design system"],published:true,focus:[{title:"Clarity before checkout",description:"Delivered-price budgeting and purchase clarity cards bring the details that matter closer to the decision."},{title:"Support after purchase",description:"Order tracking, return progress, and a warranty organizer keep important information within reach."},{title:"One connected experience",description:"Mobile and desktop interfaces share a Figma design system with Bangla typography, responsive grids, and consistent components."}]},
    {id:"depot-iq",title:"DepotIQ",subtitle:"A clearer view of warehouse operations.",category:"Website",description:"DepotIQ is a warehouse management SaaS concept that brings day-to-day operations into one dashboard. The overview surfaces dispatch volume, picking accuracy, putaway delays, at-risk orders, hourly throughput, and inventory health, helping teams quickly understand what needs attention. The experience also brings key areas like inbound, inventory, outbound, transfers, quality, and exceptions into a clear navigation structure.",role:"UX Engineer & Product Strategist",tools:"Figma",year:"",cover:"/images/depot-iq.jpg",detailImage:"/images/depot-iq.jpg",behance:"https://www.behance.net/gallery/259257257/DepotIQ-Warehouse-Management-SaaS-UIUX-Case-Study",tags:["Warehouse management","SaaS dashboard","Data visualization"],published:true,focus:[{title:"At-a-glance operations",description:"Key order, picking, putaway, and risk metrics give teams a fast read on current warehouse activity."},{title:"Inventory health",description:"A visual inventory summary makes available, reserved, and on-hold stock easier to scan."},{title:"Clear operational navigation",description:"Dedicated areas for inbound, inventory, outbound, transfers, quality, and exceptions help keep workflows accessible."}]},
    {id:"pachok",title:"Pachok",subtitle:"Bringing home chefs and hungry people together.",category:"Mobile app",description:"A home-chef booking app designed to make discovering and booking personal cooking experiences more approachable. Pachok connects people with home chefs through a clearer journey for exploring services, choosing an experience, and arranging a booking.",role:"UX Engineer & Product Strategist",tools:"Figma",year:"2026",cover:"/images/pachok.jpg",detailImage:"/images/pachok.jpg",behance:"https://www.behance.net/gallery/257811503/Pachok-Home-Chef-Booking-App-UX-Case-Study",tags:["Home chef","Booking experience","Mobile UX"],published:true,focus:[]},
    {id:"rentaca",title:"RENTACA",subtitle:"A clearer road from browsing to booking.",category:"Website",description:"A car rental product strategy and experience case study. Explore the complete collaborative project on Behance to see the full design presentation.",role:"UX Engineer · Product Strategy · Collaborative project",tools:"Figma",year:"",cover:"/images/rentaca.jpg",detailImage:"",behance:"https://www.behance.net/gallery/244438513/RENTACA-Car-Rental-Web-Design-UIUX-Case-Study",tags:["Car rental","Web design","Case study"],published:true,focus:[]},
  ],
  services:[{title:"User experience",description:"Research, user flows, and thoughtful structure that help people find their way."},{title:"Interface design",description:"Clear, expressive interfaces for websites and mobile apps, down to the smallest detail."},{title:"Prototypes & systems",description:"Interactive prototypes and reusable components that keep an experience consistent."}],
  process:[{"title":"Interview","description":"Talk with users and stakeholders to understand their goals, needs, and expectations."},{"title":"Find the user problem","description":"Identify recurring pain points and define the problem the design should solve."},{"title":"Map the journey","description":"Trace the experience from start to finish, highlighting friction and opportunities."},{"title":"Empathy map","description":"Capture what people say, think, do, and feel to understand their perspective."},{"title":"User persona","description":"Summarize research patterns into useful personas with clear goals and challenges."},{"title":"User research","description":"Explore and validate assumptions through research, observation, and feedback."},{"title":"Card sorting","description":"Learn how users group information and which labels make sense to them."},{"title":"Information architecture","description":"Organize content and navigation so people can find what they need."},{"title":"User flow","description":"Map the steps people take to complete key tasks, including alternative paths."},{"title":"Paper wireframes","description":"Sketch low-fidelity layouts on paper to explore ideas quickly before adding detail."},{"title":"Design system","description":"Define typography, color, spacing, and interaction rules for a consistent experience."},{"title":"Components","description":"Create reusable interface elements with clear states and accessible behaviors."},{"title":"High-fidelity screens","description":"Develop polished screens with visual hierarchy, realistic content, and responsive layouts."},{"title":"Prototype","description":"Connect screens into an interactive experience to explore how the product feels."},{"title":"Test & iterate","description":"Observe users completing tasks, identify usability issues, and refine the design."}],
  socials:[{label:"Behance",url:"https://www.behance.net/mdnasimtaifuiux"},{label:"LinkedIn",url:"https://www.linkedin.com/in/md-nasim-taifuiux/"},{label:"Instagram",url:"https://www.instagram.com/ux.bytaif"},{label:"GitHub",url:"https://github.com/Nasim-Taif"},{label:"Upwork",url:"https://www.upwork.com/freelancers/~014b49a5f77f64b11e?mp_source=share"},{label:"Facebook",url:"https://www.facebook.com/nasim.taif.999/"}],
};
