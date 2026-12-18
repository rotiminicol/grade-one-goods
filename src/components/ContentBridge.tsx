import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useStore } from "@/context/StoreContext";

export type PageContentField = { key: string; kind: "text" | "image"; original: string; value: string };

export default function ContentBridge() {
  const { pathname } = useLocation();
  const { textOverrides, imageOverrides } = useStore();
  useEffect(() => {
    if (pathname.startsWith("/cms")) return;
    const originals = new WeakMap<Node, string>();
    const imageOriginals = new WeakMap<HTMLImageElement, string>();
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
        const original = originals.get(node) ?? node.textContent ?? "";
        originals.set(node, original);
        if (original.trim().length < 2) continue;
        const key = `${pathname}:text:${original.trim()}`;
        const value = textOverrides[key] ?? original.trim();
        if (node.textContent?.trim() !== value) node.textContent = value;
        fields.set(key, { key, kind: "text", original: original.trim(), value });
      }
      root.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
        const original = imageOriginals.get(image) ?? image.getAttribute("src") ?? "";
        imageOriginals.set(image, original);
        if (!original) return;
        const key = `${pathname}:image:${original}`;
        const value = imageOverrides[key] ?? original;
        if (image.getAttribute("src") !== value) image.setAttribute("src", value);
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
