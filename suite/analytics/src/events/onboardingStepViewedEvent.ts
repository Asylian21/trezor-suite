import type { AttributeDef, EventDef } from '@suite-common/analytics';

import { EventType } from '../constants';

type Attributes = {
    stepName: AttributeDef<string>;
    stepIndex: AttributeDef<number>;
    platform: AttributeDef<'desktop'>;
};

export const onboardingStepViewedEvent: EventDef<Attributes, EventType.OnboardingStepViewed> = {
    name: EventType.OnboardingStepViewed,
    descriptionTrigger:
        'Fired once when an onboarding step screen is entered. Re-fires on re-entry, not on re-render.',
    changelog: [{ version: '?', notes: 'added' }],

    attributes: {
        stepName: {
            changelog: [{ version: '?', notes: 'added' }],
        },
        stepIndex: {
            changelog: [{ version: '?', notes: 'added' }],
        },
        platform: {
            changelog: [{ version: '?', notes: 'added' }],
        },
    },
};
