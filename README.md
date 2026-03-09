ami is a full-stack wellness platform that transforms static health data into a dynamic, AI-driven "Perspective". By leveraging a Groq-powered AI agent and a persistent PostgreSQL backend, ami provides users with a secure "Health Vault" to track vitals and receive real-time, context-aware coaching.

🛠️ Technical Architecture
Real-Time AI Inference: Integrated Groq (Llama 3) to provide sub-second wellness advice, utilizing the user's live profile data for personalized blueprints.

Database Persistence & Security: Engineered a PostgreSQL schema in Supabase with Row Level Security (RLS) to ensure sensitive health data is only accessible by the authenticated owner.

Automated User Provisioning: Implemented PL/pgSQL triggers to automatically initialize user profile records upon signup, ensuring a seamless onboarding flow.

Reactive Vitals Engine: Built with React and TypeScript, using useMemo to calculate BMI categories on-the-fly without unnecessary re-renders.

🚀 Core Features
Health Vault: A centralized hub for managing vitals (Height, Weight, Age, Gender) and setting primary wellness goals.

Live Vitals Dashboard: A data-driven summary displaying BMI progress, step counts, and sleep cycles fetched dynamically from the cloud.

Interactive AI Agent: A conversational wellness coach that "remembers" your metrics to provide tailored health insights.

🏗️ The Tech Stack
Frontend: React.js, TypeScript, Vite, Tailwind CSS, Framer Motion.

Backend: Supabase (PostgreSQL, Auth, Edge Functions).

AI Engine: Groq SDK / Llama 3.

Roadmap
Passive Mood Tracking: Automating the 7-day mood tracker via sentiment analysis of user-AI interactions.

Wearable API: Syncing live health data from Google Fit and Apple Health.
