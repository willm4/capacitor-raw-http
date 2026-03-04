export interface RawHttpPlugin {
    postFile(options: {
        url: string;
        filePath: string;
        headers?: Record<string, string>;
    }): Promise<{
        status: number;
        data: string;
    }>;
}
