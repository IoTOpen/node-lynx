import { afterEach, describe, expect, it, vi } from 'vitest';

import { LynxClient } from '../src/client';
import { HTTPError } from '../src/util';
import { zero } from '../src/zero';

const baseUrl = 'https://lynx.example.com';

const publicClient = {
    id: 'client id',
    name: 'Client',
    trusted: false,
    icon_uri: 'https://client.example/icon.png',
    tos_uri: 'https://client.example/tos',
    policy_uri: 'https://client.example/policy',
    redirect_uris: ['http://127.0.0.1/callback'],
};

const jsonResponse = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('GetOAuth2PublicClient', () => {
    it('reads the client from the endpoint that any signed-in user may call', async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, _options?: RequestInit) => jsonResponse(publicClient));
        vi.stubGlobal('fetch', fetchMock);
        const client = new LynxClient(baseUrl, 'api-token');

        await expect(client.getOAuth2PublicClient('client id')).resolves.toEqual(publicClient);

        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(fetchMock.mock.calls[0]?.[0]).toBe(`${baseUrl}/api/v2/oauth2/client/client%20id`);
    });

    it('falls back to the admin endpoint when the API does not have the new endpoint', async () => {
        const fetchMock = vi.fn(async (input: RequestInfo | URL, _options?: RequestInit) => {
            if (String(input).includes('/admin/')) {
                return jsonResponse({
                    ...publicClient,
                    client_secret: 'secret',
                    public: false,
                    allowed_scopes: ['openid'],
                    id_token_alg: '',
                    kid: '',
                    created: 1,
                    updated: 2,
                });
            }
            return jsonResponse({ message: 'not found' }, 404);
        });
        vi.stubGlobal('fetch', fetchMock);
        const client = new LynxClient(baseUrl, 'api-token');

        await expect(client.getOAuth2PublicClient('client id')).resolves.toEqual(publicClient);

        expect(fetchMock.mock.calls.map(([input]) => input)).toEqual([
            `${baseUrl}/api/v2/oauth2/client/client%20id`,
            `${baseUrl}/api/v2/admin/oauth2/client/client%20id`,
        ]);
    });

    it('does not fall back on other errors', async () => {
        const fetchMock = vi.fn(async () => jsonResponse({ message: 'unauthorized' }, 401));
        vi.stubGlobal('fetch', fetchMock);
        const client = new LynxClient(baseUrl, 'api-token');

        const error = await client.getOAuth2PublicClient('client').then(
            () => undefined,
            (e: unknown) => e,
        );

        expect(error).toBeInstanceOf(HTTPError);
        expect(error).toMatchObject({ status: 401 });
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });
});

describe('UpdateOAuth2Client', () => {
    it('sends the public flag', async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, options?: RequestInit) => jsonResponse(JSON.parse(String(options?.body))));
        vi.stubGlobal('fetch', fetchMock);
        const client = new LynxClient(baseUrl, 'api-token');

        await client.updateOAuth2Client({ ...zero.getOAuth2Client(), id: 'c', public: true });

        const [input, options] = fetchMock.mock.calls[0] ?? [];
        expect(input).toBe(`${baseUrl}/api/v2/admin/oauth2/client/c`);
        expect(options?.method).toBe('PUT');
        expect(JSON.parse(String(options?.body))).toMatchObject({ public: true });
    });

    it('sends the allowed resources', async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, options?: RequestInit) => jsonResponse(JSON.parse(String(options?.body))));
        vi.stubGlobal('fetch', fetchMock);
        const client = new LynxClient(baseUrl, 'api-token');

        await client.updateOAuth2Client({ ...zero.getOAuth2Client(), id: 'c', allowed_resources: ['https://mcp.example.com/mcp'] });

        const [, options] = fetchMock.mock.calls[0] ?? [];
        expect(JSON.parse(String(options?.body))).toMatchObject({ allowed_resources: ['https://mcp.example.com/mcp'] });
    });
});

describe('zero OAuth2 clients', () => {
    it('start without allowed resources', () => {
        expect(zero.getEmptyOAuth2Client().allowed_resources).toEqual([]);
        expect(zero.getOAuth2Client().allowed_resources).toEqual([]);
    });
});
