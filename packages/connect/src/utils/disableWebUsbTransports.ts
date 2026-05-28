import type { ConnectSettingsTransport } from '@trezor/connect-common';

const isWebUsbTransport = (t: ConnectSettingsTransport): boolean =>
    (t as { name?: string }).name === 'WebUsbTransport';

/**
 * Compute the transports list after disabling WebUSB. Filters WebUsbTransport
 * out of the caller's current list; if the result is empty, falls back to the
 * supplied env defaults MINUS WebUsbTransport (so the disable is not undone by
 * a default-restore that includes WebUSB).
 */
export const computeDisabledWebUsbTransports = (
    current: readonly ConnectSettingsTransport[],
    defaults: readonly ConnectSettingsTransport[],
): ConnectSettingsTransport[] => {
    const filtered = current.filter(t => !isWebUsbTransport(t));
    if (filtered.length) return filtered;

    return defaults.filter(t => !isWebUsbTransport(t));
};
