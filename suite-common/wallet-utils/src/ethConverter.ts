import { fromWei as _fromWei, toWei as _toWei } from 'web3-utils';

import type { Branded } from '@trezor/type-utils';
import { BigNumber } from '@trezor/utils';

type HexString = `0x${string}`;
type IntegerString = `${bigint}`;
type DecimalString = `${bigint}` | `${bigint}.${bigint}`;

type Wei = Branded<'wei'>;
type Gwei = Branded<'gwei'>;
type Ether = Branded<'ether'>;

interface EthValue {
    toWei(format: 'hex'): Wei & HexString;
    toWei(format: 'bigint'): Wei & bigint;
    toWei(format?: 'string'): Wei & IntegerString;
    toGwei(format?: 'string'): Gwei & DecimalString;
    toEther(format: 'bignumber'): Ether & BigNumber;
    toEther(format?: 'string'): Ether & DecimalString;
}

const toHex = (value: IntegerString): HexString => `0x${BigInt(value).toString(16)}`;

const convertUnit = (wei: IntegerString) =>
    ({
        toWei: ((format = 'string') => {
            switch (format) {
                case 'hex':
                    return toHex(wei);
                case 'bigint':
                    return BigInt(wei);
                case 'string':
                    return wei;
            }
        }) as EthValue['toWei'],
        toGwei: (_format = 'string') => _fromWei(wei, 'gwei'),
        toEther: (format = 'string') => {
            const ether = _fromWei(wei, 'ether');
            switch (format) {
                case 'bignumber':
                    return new BigNumber(ether);
                case 'string':
                    return ether;
            }
        },
    }) as EthValue;

const convertFormat = (value: IntegerString) => ({
    toHex: () => toHex(value),
    toBigNumber: () => new BigNumber(value),
    toIntegerString: () => value,
    asWei: () => convertUnit(value),
});

export const fromWei = (wei: string) => convertUnit(wei as IntegerString);

export const fromGwei = (gwei: string) => convertUnit(_toWei(gwei, 'gwei') as IntegerString);

export const fromEther = (ether: string) => convertUnit(_toWei(ether, 'ether') as IntegerString);

export const fromHex = (hex: HexString) => convertFormat(BigInt(hex).toString() as IntegerString);

export const fromIntegerString = (value: string) => convertFormat(value as IntegerString);
