declare module '*.scss' {
  interface IClassNames {
    [className: string]: string
  }
  const classNames: IClassNames
  export = classNames
}

declare module '*.module.scss' {
  const classes: { [key: string]: string }
  export default classes
}

type DeepPartial<T> = T extends object
  ? {
    [P in keyof T]?: DeepPartial<T[P]>
  }
  : T

// src/types/global.d.ts

declare module '@storybook/react-webpack5' {
  import type { Meta, StoryObj, StoryFn, DecoratorFunction } from '@storybook/react';
  export { Meta, StoryObj, StoryFn, DecoratorFunction };
  export * from '@storybook/react';
}

declare module 'storybook/test' {
  // if you import from 'storybook/test', declare it here:
  export function fn(...args: unknown[]): unknown;
  // add other exports as needed
}
