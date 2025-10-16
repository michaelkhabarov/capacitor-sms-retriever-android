import { registerPlugin } from '@capacitor/core';

import type { CapacitorSmsRetrieverPlugin } from './definitions';

const CapacitorSmsRetriever = registerPlugin<CapacitorSmsRetrieverPlugin>('CapacitorSmsRetriever');

export * from './definitions';
export { CapacitorSmsRetriever };
