import type { PropValidationOptions } from '../src/lib/prop-options.js';
import { PropValidation } from '../src/lib/prop-validation.js';
import { transformAndValidateSyncTest } from '../src/lib/v0/common/transform-and-validate.js';

describe('Boolean Validation', () => {
  it.each`
    options                                        | value                    | errors
    ${{} as PropValidationOptions}                 | ${{ value: undefined }}  | ${[]}
    ${{} as PropValidationOptions}                 | ${{ value: null }}       | ${[]}
    ${{ required: true } as PropValidationOptions} | ${{ value: undefined }}  | ${['isBoolean']}
    ${{ required: true } as PropValidationOptions} | ${{ value: null }}       | ${['isBoolean']}
    ${{} as PropValidationOptions}                 | ${{ value: true }}       | ${[]}
    ${{} as PropValidationOptions}                 | ${{ value: false }}      | ${[]}
    ${{} as PropValidationOptions}                 | ${{ value: 1 }}          | ${['isBoolean']}
    ${{} as PropValidationOptions}                 | ${{ value: '' }}         | ${['isBoolean']}
    ${{} as PropValidationOptions}                 | ${{ value: new Date() }} | ${['isBoolean']}
    ${{} as PropValidationOptions}                 | ${{ value: {} }}         | ${['isBoolean']}
  `(
    'PropValidation($options) should validate $value',
    ({ options, value, errors }) => {
      class Sample {
        @PropValidation(options) value: boolean;
      }

      const foundConstraints = transformAndValidateSyncTest(Sample, value);
      expect(foundConstraints.sort()).toEqual(errors.sort());
    },
  );
});
