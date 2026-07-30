import type { FetchRequestMethod } from './interfaces/index.js';

import { styleText } from 'node:util';

export interface FailedFetchResponseErrorContext {
    path: string;
    method: FetchRequestMethod;
    cause?: any;
}

export class FailedFetchResponseError extends Error {
    #status: number;
    get status(): number {
        return this.#status;
    }

    #path: string;
    get path(): string {
        return this.#path;
    }


    #method: FetchRequestMethod;
    get method(): FetchRequestMethod {
        return this.#method;
    }

    constructor(
        status: number,
        message: string,
        context: FailedFetchResponseErrorContext
    ) {
        super(
            [
                message,
                `FailedFetchResponseError: path   > ${styleText('greenBright', `"${context.path}"`)}`,
                `FailedFetchResponseError: method > ${styleText('greenBright', `"${context.method}"`)}`,
            ].join('\n'),
            { cause: context?.cause }
        );
        this.#path = context.path;
        this.#method = context.method;
        this.#status = status;
    }
}