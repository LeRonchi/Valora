import { useLocation } from "react-router-dom";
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
    const { pathname } = useLocation();

    useEffect(() => {
        const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
        const url = `${window.location.origin}${pathname}`;

        document.title = fullTitle;
        setMeta("name", "description", description);
        setMeta("property", "og:title", fullTitle);
        setMeta("property", "og:description", description);
        setMeta("property", "og:url", url);

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", url);
    }, [title, description, pathname]);
}