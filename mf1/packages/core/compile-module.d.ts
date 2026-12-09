// compile-module.js sets `module.exports = compileModule`,
// so its types need to use `export =` rather than `export default`.

import * as lib from './lib/compile-module';

declare const compileModule: typeof lib.default;

declare namespace compileModule {
  export type MessageFunction<ReturnType extends 'string' | 'values'> =
    lib.MessageFunction<ReturnType>;
  export type MessageModule<
    Shape,
    ReturnType extends 'string' | 'values' = 'string'
  > = lib.MessageModule<Shape, ReturnType>;
  export type StringStructure = lib.StringStructure;
}

export = compileModule;
