declare module 'bss' {
  /**
   * bss returns a chainable builder. The builder is a tagged template
   * (`b\`...\``) and every chained call returns a fresh builder. `.style`
   * yields the generated CSS class name **string**; the builder also coerces
   * to that class name in strings (`${builder}`) and via `String(builder)`.
   * Pseudo-selectors ($hover, $active, $disabled, ...) chain the builder.
   */
  interface BssBuilder {
  /**
   * The raw generated style **object** (NOT a class-name string; reading
   * `.style` and using it as a class name yields "[object Object]"). Use
   * `String(builder)` for the class name ("abc123") or `+ builder` for the
   * selector form (".abc123").
   */
  readonly style: Record<string, unknown>
  /** The generated CSS class name **string** (e.g. "abc123"). */
  readonly class: string
  toString(): string
  valueOf(): string

    readonly $hover: BssBuilder
    readonly $active: BssBuilder
    readonly $visited: BssBuilder
    readonly $disabled: BssBuilder
    readonly $focus: BssBuilder
    readonly $checked: BssBuilder
    readonly $placeholder: BssBuilder
    readonly $before: BssBuilder
    readonly $after: BssBuilder
    readonly $firstChild: BssBuilder
    readonly $lastChild: BssBuilder
    readonly $not: BssBuilder
    readonly $media: (query: string) => BssBuilder
    readonly $nest: (selector: string, style: Record<string, unknown>) => BssBuilder

    /** Tagged-template / plain call: returns a chained builder. */
    (strings: TemplateStringsArray | string, ...values: unknown[]): BssBuilder
  }

  interface Bss {
    (strings: TemplateStringsArray | string, ...values: unknown[]): BssBuilder

    css(selector: Record<string, unknown> | string, style?: Record<string, unknown>): BssBuilder
    helper(name: string, fn: (...args: unknown[]) => BssBuilder): void

    $keyframes(name: string, props: Record<string, unknown>): string
    $media(query: string): BssBuilder
    $nest(selector: string, style: Record<string, unknown>): BssBuilder
    $import(url: string): string

    classPrefix: string
    setDebug(debug: boolean): void
    getSheet(): CSSStyleSheet | null
    getRules(): string[]
  }

  const bss: Bss
  export default bss
}