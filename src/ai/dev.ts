import { config } from 'dotenv';
config();

import '@/ai/flows/refine-generated-recipe-flow.ts';
import '@/ai/flows/identify-ingredients-from-photo.ts';
import '@/ai/flows/generate-recipe-from-ingredients-flow.ts';