import { WebPlugin } from '@capacitor/core';
import type { RawHttpPlugin } from './definitions';
export declare class RawHttpWeb extends WebPlugin implements RawHttpPlugin {
    postFile(_options: {
        url: string;
        filePath: string;
        headers?: Record<string, string>;
    }): Promise<{
        status: number;
        data: string;
    }>;
}
