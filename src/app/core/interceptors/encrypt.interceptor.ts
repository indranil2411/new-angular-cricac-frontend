import { HttpInterceptorFn, HttpParams } from '@angular/common/http';
import { from, switchMap } from 'rxjs';

const keysToEncrypt = [
    'id', 'Id', 'universityId', 
    'courseId', 'userId', 'roleId', 'smtpsId', 'migrationId',
    'applicationId', 'messageId', 'mailCommunicationId', 'userMailCalendarId',
    'bankDetailsId', 'voucherId', 'agentsId', 'agentId', 'universityEntryRequirementId', 'universityFilterId',
    'universityAffiliateId', 'universityContractId', 'emailTemplatesId', 'primaryStatusId', 'agentCommunicationStatusId',
    'studentPreviousQualificationId', 'applicationCommentsId', 'username', 'jobRole', 'storeId', 'manufactureId', 'camsId',
    'universityCountryId', 'destinationCountryId', 'studentCountryId', 'intakeName', 'promotion', 'customerId'
];

const secret = 'crizacBJJF2w5hSgE6L05Lcencode';
let cryptoKey: CryptoKey | null = null;

async function initCryptoKey(): Promise<CryptoKey> {
    if (cryptoKey) return cryptoKey;
    const encoder = new TextEncoder();
    const keyData = await crypto.subtle.digest('SHA-256', encoder.encode(secret));
    cryptoKey = await crypto.subtle.importKey(
        'raw', keyData, { name: 'AES-CBC' }, false, ['encrypt', 'decrypt']
    );
    return cryptoKey;
}

async function encrypt(text: string): Promise<string> {
    try {
        const key = await initCryptoKey();
        const iv = new Uint8Array(16);
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const encryptedBuffer = await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, key, data);
        const encryptedArray = Array.from(new Uint8Array(encryptedBuffer));
        const base64 = btoa(String.fromCharCode.apply(null, encryptedArray));
        return encodeURIComponent(base64);
    } catch (error) {
        console.error('Encryption error:', error);
        return text;
    }
}

export const encryptInterceptor: HttpInterceptorFn = (req, next) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
    const url = new URL(req.urlWithParams, origin);
    const searchParams = new URLSearchParams(url.search);
    const lowerKeysToEncrypt = keysToEncrypt.map(k => k.toLowerCase());
    const paramPairs: string[] = [];
    const encryptPromises: Promise<void>[] = [];

    searchParams.forEach((value, key) => {
        if (lowerKeysToEncrypt.includes(key.toLowerCase()) && value !== '') {
            encryptPromises.push(
                encrypt(value).then(encrypted => {
                    paramPairs.push(`${key}=${encrypted}`);
                })
            );
        } else {
            paramPairs.push(`${key}=${value}`);
        }
    });

    if (encryptPromises.length === 0) {
        return next(req);
    }

    return from(Promise.all(encryptPromises)).pipe(
        switchMap(() => {
            const queryString = paramPairs.join('&');
            const updatedUrl = url.origin + url.pathname + (queryString ? '?' + queryString : '');
            const cloned = req.clone({ url: updatedUrl });
            return next(cloned);
        })
    );
};
