type Shadow = {
  mode: 'open' | 'closed';
  html: string;
  delegatesFocus?: boolean;
  clonable?: boolean;
  serializable?: boolean;
};

type Captured = {
  /** A shadow root with the captured content, as the page's declarative shadow DOM had. */
  shadow?: Shadow;
  /** An inline style React would write differently (`!important`, a property set twice). */
  style?: string;
  /** Attributes React keeps for itself (`ref`, `key`…), would write differently, or would not write. */
  attributes?: Record<string, string>;
};

const withShadow = new WeakSet<Element>();

/** Attaches the shadow root, with the declarative shadow roots inside it. */
function attach(host: Element, { html, ...init }: Shadow) {
  let root: ShadowRoot;
  try {
    root = host.attachShadow(init as ShadowRootInit);
  } catch {
    return; // an element that cannot have one: the browser left the template as it was
  }
  const parser = root as ShadowRoot & { setHTMLUnsafe?: (html: string) => void };
  if (parser.setHTMLUnsafe) parser.setHTMLUnsafe(html);
  else {
    root.innerHTML = html;
    declarative(root);
  }
}

/** Where the browser cannot parse declarative shadow roots in markup it is given, attaches them. */
function declarative(scope: ParentNode) {
  for (const template of Array.from(scope.querySelectorAll('template[shadowrootmode]'))) {
    const host = template.parentElement;
    const mode = template.getAttribute('shadowrootmode')?.toLowerCase();
    if (!host || host.shadowRoot || withShadow.has(host) || (mode !== 'open' && mode !== 'closed')) continue;
    let root: ShadowRoot;
    try {
      root = host.attachShadow({
        mode,
        delegatesFocus: template.hasAttribute('shadowrootdelegatesfocus'),
      });
    } catch {
      continue;
    }
    withShadow.add(host);
    root.append((template as HTMLTemplateElement).content);
    template.remove();
    declarative(root);
  }
}

/** Puts on an element what the captured page had and JSX cannot express. */
export const dom =
  ({ shadow, style, attributes }: Captured) =>
  (element: Element | null) => {
    if (!element) return;
    // A closed shadow root cannot be seen again: remember the elements that have one.
    if (shadow && !withShadow.has(element)) {
      withShadow.add(element);
      if (!element.shadowRoot) attach(element, shadow);
    }
    if (style !== undefined) element.setAttribute('style', style);
    for (const [name, value] of Object.entries(attributes ?? {})) {
      try {
        element.setAttribute(name, value);
      } catch {
        // a name the DOM does not accept
      }
    }
  };
