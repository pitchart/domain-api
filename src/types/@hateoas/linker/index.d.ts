import * as HateoasLinker from '@hateoas/linker';

declare module '@hateoas/linker' {
  export class LinkItem {
    protected templated: boolean;
    protected templatable: boolean;
    protected args: any[];
    
    constructor(...args: any[]);
    append(...args: any[]): void;
    isEmpty(): boolean;
  }

  export class HalLink extends LinkItem {
    get href(): string;
    toJSON(): string | { href: string; templated: boolean };
  }

  export class HalOrigin extends LinkItem {
    toString(): string;
  }

  export class HalPath extends LinkItem {
    toString(): string;
    protected transformArg(arg: any): string;
  }

  export class HalSegmentVariable extends LinkItem {
    toString(): string;
  }

  export class HalParam extends LinkItem {
    leadSymbol: string;
    toString(): string;
    getLeadSymbol(): string;
    ignoreParams(paramValues: HalParamValue): HalParam;
  }

  export class HalParamValue extends LinkItem {
    leadSymbol: string;
    toString(): string;
    getLeadSymbol(): string;
    protected transformArg(arg: Record<string, any>): string;
  }

  export function origin(...args: any[]): HalOrigin;
  export function segment(...args: any[]): HalSegmentVariable;
  export function param(...args: any[]): HalParam;
  export function paramValue(...args: any[]): HalParamValue;
  export function link(...args: any[]): HalLink;

  export interface Links {
    [key: string]: string | { href: string; templated: boolean };
  }

  export function linkCollection<T>(data: T, links: Links): { _data: T; _links: Links };
  export function linkObject<T extends object>(object: T, links: Links): T & { _links: Links };
}

export default HateoasLinker as "@hateoas/linker";
