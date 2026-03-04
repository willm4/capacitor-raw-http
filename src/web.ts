import { WebPlugin } from '@capacitor/core';

import type { RawHttpPlugin } from './definitions';

export class RawHttpWeb extends WebPlugin implements RawHttpPlugin {
  async postFile(_options: {
    url: string;
    filePath: string;
    headers?: Record<string, string>;
  }): Promise<{ status: number; data: string }> {
    throw this.unimplemented('postFile is not available on web.');
  }
}