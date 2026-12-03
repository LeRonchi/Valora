import { useEffect } from "react";

import { siteConfig } from "../lib/site-config";

type PageMeta = {
    title?: string;
    description: string;
};

/** Acha a meta tag no <head> (ou cria) e troca o conteúdo dela. */
function setMeta(attr: "name" | "property", key: string, content: string) {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);

    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, key);
        document.head.appendChild(element);
    }

    element.setAttribute("content", content);
}

export function usePageMeta({ title, description }: PageMeta) {
    useEffect(() => {
        const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;

        document.title = fullTitle;
        setMeta("name", "description", description);
        setMeta("property", "og:title", fullTitle);
        setMeta("property", "og:description", description);
    }, [title, description]);
}