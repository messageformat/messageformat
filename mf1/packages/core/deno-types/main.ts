// Type-level smoke test for ES module consumers of this package.
// Checked by scripts/check-deno-types.mjs; not part of the published files.
import MessageFormat from '@messageformat/core';
import compileModule from '@messageformat/core/compile-module';
import type {
  CustomFormatter,
  MessageFormatOptions,
  MessageFunction
} from '@messageformat/core';

const options: MessageFormatOptions<'string'> = { currency: 'EUR' };
const mf: MessageFormat = new MessageFormat('en', options);
const msg: MessageFunction<'string'> = mf.compile('A {TYPE} example.');

const custom: CustomFormatter = value => String(value);
const moduleSource: string = compileModule(mf, { greeting: 'Hello {$name}' });

console.log(msg({ TYPE: 'simple' }), custom(1, 'en', null), moduleSource);
