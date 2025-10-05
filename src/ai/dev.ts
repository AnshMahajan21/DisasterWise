'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-risk-assessment.ts';
import '@/ai/flows/personalized-quiz-tips.ts';
import '@/ai/flows/emergency-plan-generator.ts';
import '@/ai/flows/quiz-generator.ts';
