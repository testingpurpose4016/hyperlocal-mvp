/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
/**
 * MIGRATION CHECKLIST:
 * - [x] Imports use adapters
 */
import { useMutation } from 'convex/react';
import { api } from '../../../../convex/_generated/api';

export function useSendOtp() {
    const { mutate, isLoading } = useMutation(api.auth.sendOtp);
    return { sendOtp: mutate, isSending: isLoading };
}

export function useVerifyOtp() {
    const { mutate, isLoading } = useMutation(api.auth.verifyOtpAndSignIn);
    return { verifyOtp: mutate, isVerifying: isLoading };
}