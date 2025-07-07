import { ContentMetadata } from "./ContentMetadata";
export declare enum ContentCategory {
    RESEARCH_PAPERS = "research_papers",
    INDUSTRY_NEWS = "industry_news",
    CASE_STUDIES = "case_studies",
    TOOLKITS_GUIDES = "toolkits_guides",
    WEBINARS = "webinars"
}
export declare enum ContentStatus {
    DRAFT = "draft",
    PUBLISHED = "published",
    ARCHIVED = "archived"
}
export declare enum ContentType {
    ARTICLE = "article",
    LINK = "link",
    DOCUMENT = "document",
    VIDEO = "video",
    WEBINAR = "webinar"
}
export interface ContentItem {
    id: string;
    title: string;
    description: string;
    content?: string;
    categoryid?: number;
    typeid?: number;
    statusid?: number;
    authorid: string;
    publishedat?: Date;
    externalurl?: string;
    downloadurl?: string;
    attachmenturls?: string[];
    thumbnailurl?: string;
    tags: string[];
    metadata: ContentMetadata;
    createdat: Date;
    updatedat?: Date;
}
//# sourceMappingURL=ContentItem.d.ts.map