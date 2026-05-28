import type { ConnectSettingsTransport, Transport } from '@trezor/connect-common';

import { computeDisabledWebUsbTransports } from '../disableWebUsbTransports';

const transportRef = (name: string): ConnectSettingsTransport => ({ name }) as unknown as Transport;

const BridgeT = transportRef('BridgeTransport');
const WebUsbT = transportRef('WebUsbTransport');
const NodeUsbT = transportRef('NodeUsbTransport');

describe('computeDisabledWebUsbTransports', () => {
    it('removes WebUsbTransport from a mixed list', () => {
        expect(computeDisabledWebUsbTransports([BridgeT, WebUsbT], [BridgeT, WebUsbT])).toEqual([
            BridgeT,
        ]);
    });

    it('falls back to defaults without WebUsbTransport when current becomes empty', () => {
        // WebUSB-only initial list → filter empties it → defaults minus WebUSB = [Bridge]
        expect(computeDisabledWebUsbTransports([WebUsbT], [BridgeT, WebUsbT])).toEqual([BridgeT]);
    });

    it('returns an empty list when both current and defaults are WebUSB-only', () => {
        expect(computeDisabledWebUsbTransports([WebUsbT], [WebUsbT])).toEqual([]);
    });

    it('preserves a list that contains no WebUsbTransport (no-op filter)', () => {
        expect(computeDisabledWebUsbTransports([BridgeT, NodeUsbT], [BridgeT, WebUsbT])).toEqual([
            BridgeT,
            NodeUsbT,
        ]);
    });

    it('matches WebUsbTransport on classes too (function with name)', () => {
        const WebUsbClass = function WebUsbTransport() {} as unknown as ConnectSettingsTransport;
        const BridgeClass = function BridgeTransport() {} as unknown as ConnectSettingsTransport;
        expect(computeDisabledWebUsbTransports([WebUsbClass, BridgeClass], [BridgeClass])).toEqual([
            BridgeClass,
        ]);
    });
});
