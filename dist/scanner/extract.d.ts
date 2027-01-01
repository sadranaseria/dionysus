import type { File } from '@babel/types';
export interface Definition {
    file: string;
    start: number;
    end: number;
    code: string;
}
export declare function extractDefinitions(ast: File, source: string, file: string): Definition[];
//# sourceMappingURL=extract.d.ts.map