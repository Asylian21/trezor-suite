import { type ReactNode } from 'react';

import { Translation, type TranslationKey } from '@suite/intl';
import { type NetworkSymbol } from '@suite-common/wallet-config';
import { Box, Card, Column, IconButton, Row, Text } from '@trezor/components';
import { CoinLogo } from '@trezor/product-components';

type NetworkCardProps = {
    symbol: NetworkSymbol;
    name: string;
    label?: TranslationKey;
    isEnabled: boolean;
    isDisabled: boolean;
    onClick?: (symbol: NetworkSymbol, isEnabled: boolean) => void;
    onSettings?: (symbol: NetworkSymbol) => void;
    rightContent?: ReactNode;
};

export const NetworkCard = ({
    symbol,
    name,
    label,
    isEnabled,
    isDisabled,
    onClick,
    onSettings,
    rightContent,
}: NetworkCardProps) => (
    <Box opacity={isDisabled ? 0.5 : 1} width="100%" pointerEvents={isDisabled ? 'none' : 'auto'}>
        <Card
            key={symbol}
            paddingType="none"
            onClick={onClick ? () => onClick(symbol, !isEnabled) : undefined}
        >
            <Row padding={{ vertical: 12, horizontal: 14 }} gap={12}>
                <CoinLogo size={24} symbol={symbol} type="network" />
                <Column flex="1" minHeight={32} justifyContent="center">
                    <Text typographyStyle="body-sm-strong">{name}</Text>
                    {label && (
                        <Text typographyStyle="body-xs" intent="neutral" priority="secondary">
                            <Translation id={label} />
                        </Text>
                    )}
                </Column>
                <Row gap={12} onClick={e => e.stopPropagation()}>
                    {onSettings && (
                        // Make the clickable area bigger
                        <Box padding={8} margin={-8} onClick={() => onSettings(symbol)}>
                            <IconButton
                                size="small"
                                icon="sliders"
                                onClick={e => {
                                    e.stopPropagation();
                                    onSettings(symbol);
                                }}
                                intent="neutral"
                                priority="secondary"
                            />
                        </Box>
                    )}
                    {rightContent}
                </Row>
            </Row>
        </Card>
    </Box>
);
