import { ERRORS, type UpdateConnectSettings, factory } from '@trezor/connect-common';
import { parseConnectSettings } from '@trezor/connect-common/src/data/connectSettings';
// Deep import bypasses the `@trezor/transport` barrel so browser bundlers
// do not resolve sibling node-only modules (`UdpTransport`/`dgram`,
// `NodeUsbTransport`/`usb`).
import { BridgeTransport } from '@trezor/transport/src/transports/bridge';
import { TRANSPORT } from '@trezor/transport-common';
import { WebUsbTransport } from '@trezor/transport-web';

import { config } from './data/config';
import { CoreInModule } from './impl/core-in-module';
import { computeDisabledWebUsbTransports } from './utils/disableWebUsbTransports';

class CoreInModuleWeb extends CoreInModule {
    protected get defaultTransports() {
        return [BridgeTransport, WebUsbTransport];
    }

    updateProxy(proxy: UpdateConnectSettings['proxy']) {
        if (proxy !== undefined) {
            throw ERRORS.TypedError(
                'Method_InvalidPackage',
                'proxy setting is not supported in web environment',
            );
        }

        return Promise.resolve();
    }

    disableWebUSB() {
        const transports = computeDisabledWebUsbTransports(
            this.settings.transports ?? [],
            this.defaultTransports,
        );
        this.settings = parseConnectSettings({ ...this.settings, transports });
        this.handleCoreMessage({ type: TRANSPORT.SET_TRANSPORTS, payload: { transports } });
    }

    async requestWebUSBDevice() {
        try {
            await window.navigator.usb.requestDevice({ filters: config.webusb });
            this.handleCoreMessage({ type: TRANSPORT.REQUEST_DEVICE });
        } catch {
            // empty
        }
    }
}

const impl = new CoreInModuleWeb();

// Exported to enable using directly
const TrezorConnect = factory(
    {
        eventEmitter: impl.eventEmitter,
        init: impl.init.bind(impl),
        call: impl.call.bind(impl),
        updateConnectSettings: impl.updateConnectSettings.bind(impl),
        uiResponse: impl.uiResponse.bind(impl),
        cancel: impl.cancel.bind(impl),
        dispose: impl.dispose.bind(impl),
    },
    {
        disableWebUSB: impl.disableWebUSB.bind(impl),
        requestWebUSBDevice: impl.requestWebUSBDevice.bind(impl),
    },
);

export default TrezorConnect;

// allowed only here
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
export * from './exports';

if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
        impl.dispose();
    });
}
