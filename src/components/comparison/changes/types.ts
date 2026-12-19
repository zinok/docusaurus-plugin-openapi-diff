import { Change } from '../../../lib/deep-compare';

export type UnifiedChangeBlockProps = Omit<Change, 'key'>;
