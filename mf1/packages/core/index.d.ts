// The CommonJS entry point lib/messageformat.js sets `module.exports = MessageFormat`,
// so its types need to use `export =` rather than `export default`.
// Otherwise ES module importers such as Deno or TypeScript with `module: "node16"`
// see the default import as the module namespace object, rather than the class.

import * as lib from './lib/messageformat';

declare class MessageFormat<
  ReturnType extends 'string' | 'values' = 'string'
> extends lib.default<ReturnType> {}

declare namespace MessageFormat {
  export type CustomFormatter = lib.CustomFormatter;
  export type MessageFormatOptions<
    ReturnType extends 'string' | 'values' = 'string' | 'values'
  > = lib.MessageFormatOptions<ReturnType>;
  export type MessageFormatOptionsWithDefaults<
    ReturnType extends 'string' | 'values' = 'string' | 'values'
  > = lib.MessageFormatOptionsWithDefaults<ReturnType>;
  export type MessageFunction<ReturnType extends 'string' | 'values'> =
    lib.MessageFunction<ReturnType>;
  export type PluralFunction = lib.PluralFunction;
  export type ResolvedMessageFormatOptions<
    ReturnType extends 'string' | 'values'
  > = lib.ResolvedMessageFormatOptions<ReturnType>;
}

export = MessageFormat;
