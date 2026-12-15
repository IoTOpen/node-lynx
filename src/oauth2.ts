import type { LynxClient } from './client';
import type { OKResponse } from './types';
import type { User } from './user';
import { Endpoints, HTTPError } from './util';

export interface EmptyOAuth2Client {
    name: string
    trusted: boolean
    /** Public clients cannot keep a secret, for example MCP clients and desktop apps. They must use PKCE. */
    public: boolean
    allowed_scopes: string[]
    icon_uri: string
    tos_uri: string
    policy_uri: string
    redirect_uris: string[]
    /**
     * Resources (RFC 8707), such as MCP server URLs, that the client may request tokens for.
     * A client without any may not request a resource. Missing on Lynx API versions without
     * the field; leave it out of an update to keep the stored list.
     */
    allowed_resources?: string[]
    id_token_alg: string
    kid: string
}

export type OAuth2Client = EmptyOAuth2Client & {
    id: string
    client_secret?: string
    created: number
    updated: number
}

/** The parts of a client that any signed-in user may read, for example to show it on a consent page. */
export interface OAuth2PublicClient {
    id: string
    name: string
    trusted: boolean
    icon_uri: string
    tos_uri: string
    policy_uri: string
    redirect_uris: string[]
}

export interface OAuth2Scope {
    scope: string
    description: string
}

export interface OAuth2Consent {
    id: string
    oauth2_client_id: string
    scopes: string[]
}

export interface ConsentAcceptResponse {
    redirect_to: string
}

export function GetOAuth2Clients(this: LynxClient) {
    return this.requestJson<OAuth2Client[]>(`${Endpoints.OAuth2Admin}/client`);
}

export function DeleteOAuth2Client(this: LynxClient, client: OAuth2Client) {
    return this.requestJson<OKResponse>(
        `${Endpoints.OAuth2Admin}/client/${client.id}`, {
            method: 'DELETE',
        });
}

export function GetIDTokenAlgorithms(this: LynxClient) {
    return this.requestJson<string[]>(`${Endpoints.OAuth2}/algs`);
}

export function GetOAuth2Client(this: LynxClient, id: string) {
    return this.requestJson<OAuth2Client>(
        `${Endpoints.OAuth2Admin}/client/${id}`);
}

/**
 * Reads the public parts of a client. Unlike getOAuth2Client, any signed-in user may call it.
 * Lynx API versions without this endpoint answer 404, and the client is then read through
 * the admin endpoint instead.
 */
export async function GetOAuth2PublicClient(this: LynxClient, id: string): Promise<OAuth2PublicClient> {
    try {
        return await this.requestJson<OAuth2PublicClient>(
            `${Endpoints.OAuth2}/client/${encodeURIComponent(id)}`);
    } catch (e) {
        if (!(e instanceof HTTPError) || e.status !== 404) {
            throw e;
        }
    }
    const client = await this.requestJson<OAuth2Client>(
        `${Endpoints.OAuth2Admin}/client/${encodeURIComponent(id)}`);
    return {
        id: client.id,
        name: client.name,
        trusted: client.trusted,
        icon_uri: client.icon_uri,
        tos_uri: client.tos_uri,
        policy_uri: client.policy_uri,
        redirect_uris: client.redirect_uris,
    };
}

export function CreateOAuth2Client(this: LynxClient, client: EmptyOAuth2Client) {
    return this.requestJson<OAuth2Client>(
        `${Endpoints.OAuth2Admin}/client`, {
            method: 'POST',
            body: JSON.stringify(client),
        });
}

export function UpdateOAuth2Client(this: LynxClient, client: OAuth2Client) {
    return this.requestJson<OAuth2Client>(
        `${Endpoints.OAuth2Admin}/client/${client.id}`, {
            method: 'PUT',
            body: JSON.stringify(client),
        });
}

export function ConsentOauth2Authorization(this: LynxClient, request: Record<string, string>) {
    return this.requestJson<ConsentAcceptResponse>(
        `${Endpoints.OAuth2}/consent`, {
            method: 'POST',
            body: JSON.stringify(request),
        });
}

export function GetUserOAuth2Consents(this: LynxClient, user: User) {
    return this.requestJson<OAuth2Consent[]>(`${Endpoints.User}/${user.id}/security/consent`);
}

export function DeleteUserOAuth2Consent(this: LynxClient, user: User, consent: OAuth2Consent) {
    return this.requestJson<OKResponse>(
        `${Endpoints.User}/${user.id}/security/consent/${consent.id}`, {
            method: 'DELETE',
        });
}

export function GetOAuth2Scopes(this: LynxClient) {
    return this.requestJson<OAuth2Scope[]>(`${Endpoints.OAuth2Admin}/scope`);
}
