/**
 * Type definitions for html-to-pdfmake.
 * The package is CommonJS (`module.exports = function`), hence `export =`.
 * With `esModuleInterop` / `allowSyntheticDefaultImports`:  import htmlToPdfmake from 'html-to-pdfmake'
 * Otherwise:                                                import htmlToPdfmake = require('html-to-pdfmake')
 */

declare function htmlToPdfmake(
  html: string,
  options: htmlToPdfmake.Options & { imagesByReference: true }
): htmlToPdfmake.ResultWithImages;
declare function htmlToPdfmake(
  html: string,
  options?: htmlToPdfmake.Options & { imagesByReference?: false | undefined }
): htmlToPdfmake.Content;
declare function htmlToPdfmake(
  html: string,
  options?: htmlToPdfmake.Options
): htmlToPdfmake.Content | htmlToPdfmake.ResultWithImages;

declare namespace htmlToPdfmake {
  /** A pdfmake content node. Kept loose so that no dependency on pdfmake typings is needed. */
  type Node = { [key: string]: any };

  /** The converted content: assignable to the `content` property of a pdfmake document definition. */
  type Content = Node | Node[];

  /** The part of a `window` object that is used: its `DOMParser` (jsdom, happy-dom, linkedom...). A DOM `Window` is accepted too. */
  interface WindowLike {
    DOMParser: new () => {
      parseFromString(string: string, type: "text/html"): unknown;
    };
  }

  interface CustomTagParams {
    element: HTMLElement;
    parents: HTMLElement[];
    /** The pdfmake node built for the element: modify it and return it. */
    ret: Node;
  }

  interface Options {
    /** The `window` object (required server side, e.g. `new JSDOM('').window`). */
    window?: Window | WindowLike | undefined;
    /** Override (object), add (object) or remove (null) the default styles of a tag; a property set to '' is deleted. */
    defaultStyles?: { [tag: string]: { [property: string]: any } | null } | undefined;
    /** Use the width/height defined in styles for a table's cells and rows. Default: false */
    tableAutoSize?: boolean | undefined;
    /** Return `{content, images}` to handle `<img>` tags by reference. Default: false */
    imagesByReference?: boolean | undefined;
    /** Remove blank spaces that may cause extra blank lines in the PDF. Default: false */
    removeExtraBlanks?: boolean | undefined;
    /** Collapse vertical margins between sibling blocks like CSS does. Default: false */
    collapseMargins?: boolean | undefined;
    /** Display the `display:none` elements. Default: false */
    showHidden?: boolean | undefined;
    /** Do not add the `html-TAG` class to each node. Default: false */
    removeTagClasses?: boolean | undefined;
    /** CSS properties to ignore, e.g. `['font-family']` */
    ignoreStyles?: string[] | undefined;
    /** Sizes for the `size` attribute of `<font>`. Default: [10, 14, 16, 18, 20, 24, 28] */
    fontSizes?: number[] | undefined;
    /** Modify the text of every node; must return the new text. */
    replaceText?: ((text: string, parents: HTMLElement[]) => string) | undefined;
    /** Handle non-regular HTML tags or change how a tag is converted; must return the node. */
    customTag?: ((params: CustomTagParams) => Node) | undefined;
    /** Keep `attachment` and `linkToFile` of `data-pdfmake`. Only for trusted HTML. Default: false */
    allowFileKeys?: boolean | undefined;
  }

  /** The result when `imagesByReference` is `true`. */
  interface ResultWithImages {
    content: Content;
    /** Add this to the `images` property of the pdfmake document definition. */
    images: { [reference: string]: string | Node };
  }
}

export = htmlToPdfmake;
