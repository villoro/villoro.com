import { visit } from "unist-util-visit";

const TYPE_ALIASES = {
  summary: "abstract",
  tldr: "abstract",
  hint: "tip",
  important: "tip",
  check: "success",
  done: "success",
  help: "question",
  faq: "question",
  caution: "warning",
  attention: "warning",
  fail: "failure",
  missing: "failure",
  error: "danger",
  cite: "quote",
};

// `[!problem]` and `[!fix]` render as the two halves of one <ProblemFix> card
const PAIR_TYPES = ["problem", "fix"];

// Returns { type, title, children } for a `> [!TYPE] Optional title` blockquote,
// or null for a plain one. `children` doesn't include the title.
function parseCallout(node) {
  if (node?.type !== "blockquote") return null;

  const firstChild = node.children[0];
  if (!firstChild || firstChild.type !== "paragraph") return null;

  const firstText = firstChild.children[0];
  if (!firstText || firstText.type !== "text") return null;

  const match = firstText.value.match(/^\[!(\w+)\][^\n]*/i);
  if (!match) return null;

  const rawType = match[1].toLowerCase();
  const type = TYPE_ALIASES[rawType] ?? rawType;
  const title = match[0].replace(/^\[!\w+\]/, "").trim();

  // Strip [!TYPE] line from content; remaining text after the newline becomes content
  const remaining = firstText.value.slice(match[0].length).replace(/^\n/, "");

  let children;

  if (!remaining && firstChild.children.length === 1) {
    children = node.children.slice(1);
  } else if (!remaining) {
    children = [
      { ...firstChild, children: firstChild.children.slice(1) },
      ...node.children.slice(1),
    ];
  } else {
    children = [
      {
        ...firstChild,
        children: [
          { ...firstText, value: remaining },
          ...firstChild.children.slice(1),
        ],
      },
      ...node.children.slice(1),
    ];
  }

  return { type, title, children };
}

const jsxElement = (name, attributes, children) => ({
  type: "mdxJsxFlowElement",
  name,
  attributes: Object.entries(attributes).map(([name, value]) => ({
    type: "mdxJsxAttribute",
    name,
    value,
  })),
  children,
});

// One card with a named slot per half; the titles are props
const problemFix = (halves) =>
  jsxElement(
    "ProblemFix",
    Object.fromEntries(
      halves.map(({ type, title }) => [`${type}Title`, title]),
    ),
    halves.map(({ type, children }) =>
      jsxElement("Fragment", { slot: type }, children),
    ),
  );

function remarkCallouts() {
  return (tree) => {
    visit(tree, "blockquote", (node, index, parent) => {
      if (!parent) return;

      const callout = parseCallout(node);
      if (!callout) return;

      if (PAIR_TYPES.includes(callout.type)) {
        const next = parseCallout(parent.children[index + 1]);
        const isPair = callout.type === "problem" && next?.type === "fix";
        const halves = isPair ? [callout, next] : [callout];
        parent.children.splice(index, halves.length, problemFix(halves));
        return;
      }

      // An optional title after [!TYPE] becomes a bold first line
      const { type, title, children } = callout;
      const titleLine = {
        type: "paragraph",
        children: [
          { type: "strong", children: [{ type: "text", value: title }] },
        ],
      };

      parent.children[index] = jsxElement(
        "Notice",
        { type },
        title ? [titleLine, ...children] : children,
      );
    });
  };
}

export default remarkCallouts;
