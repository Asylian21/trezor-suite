import { createAdditionalBackup } from '@suite-common/backup';
import { createThunk } from '@suite-common/redux-utils';
import { type DeviceUniquePath, PROTO } from '@trezor/connect';

import { actionPrefix } from './constants';

export const createN4w1BackupThunk = createThunk(
    `${actionPrefix}/createN4w1BackupThunk`,
    (
        {
            devicePath,
            onVerificationComplete,
        }: { devicePath: DeviceUniquePath; onVerificationComplete?: () => void },
        _thunkApi,
    ) =>
        createAdditionalBackup({
            devicePath,
            backupMethod: PROTO.BackupMethod.N4W1,
            onVerificationComplete,
        }),
);
