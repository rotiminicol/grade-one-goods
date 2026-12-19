import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useStore } from "@/context/StoreContext";

export type PageContentField = { key: string; kind: "text" | "image"; original: string; value: string };

export default function ContentBridge() {
  const { pathname } = useLocation();
  const { textOverrides, imageOverrides } = useStore();
  useEffect(() => {
    if (pathname.startsWith("/cms")) return;
    const originals = new WeakMap<Node, { original: string; lastApplied: string }>();
    const imageOriginals = new WeakMap<HTMLImageElement, { original: string; lastApplied: string }>();
    let timer: ReturnType<typeof setTimeout>;
    const scan = () => {
      const fields = new Map<string, PageContentField>();
      const root = document.getElementById("root");
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,input,textarea,select,[data-no-content-edit],.sr-only") || !parent.getClientRects().length) continue;
        const current = node.textContent?.trim() ?? "";
        const previous = originals.get(node);
        const original = previous && current === previous.lastApplied ? previous.original : current;
        if (original.length < 2) {
          originals.set(node, { original, lastApplied: current });
          continue;
        }
        const key = `${pathname}:text:${original}`;
        const value = textOverrides[key] ?? original;
        if (current !== value) node.textContent = value;
        originals.set(node, { original, lastApplied: value });
        fields.set(key, { key, kind: "text", original, value });
      }
      root.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
        const current = image.getAttribute("src") ?? "";
        const previous = imageOriginals.get(image);
        const original = previous && current === previous.lastApplied ? previous.original : current;
        if (!original) {
          imageOriginals.set(image, { original, lastApplied: current });
          return;
        }
        const key = `${pathname}:image:${original}`;
        const value = imageOverrides[key] ?? original;
        if (current !== value) image.setAttribute("src", value);
        imageOriginals.set(image, { original, lastApplied: value });
        fields.set(key, { key, kind: "image", original, value });
      });
      if (window.parent !== window && new URLSearchParams(window.location.search).has("cms-editor")) {
        window.parent.postMessage({ type: "gog-page-content", pathname, fields: [...fields.values()] }, window.location.origin);
      }
    };
    const observer = new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(scan, 100); });
    observer.observe(document.getElementById("root")!, { childList: true, subtree: true, characterData: true });
    scan();
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [pathname, textOverrides, imageOverrides]);
  return null;
}
