/** @format */
type GiantContextConfig = {
    /** API key (starts with gct_) */
    apiKey: string;
    /** Base URL for the API (default: https://api.giantcontext.com) */
    baseUrl?: string;
    /** Request timeout in milliseconds (default: 30000) */
    timeout?: number;
};
/** Options for one call, its last argument */
type CallOptions = {
    /** This call's timeout in milliseconds, in place of the client's */
    timeout?: number;
};
type RequestOptions = {
    method: string;
    data?: unknown;
    params?: Record<string, unknown>;
    timeout?: number;
};
declare class GiantContextError extends Error {
    status: number;
    body: string;
    constructor(status: number, body: string);
}
/** A call that had no complete answer within its timeout. Whether a write was applied is unknown. */
declare class GiantContextTimeoutError extends Error {
    timeout: number;
    constructor(timeout: number, method: string, url: string);
}
declare class BaseResource {
    protected client: GiantContextClient;
    constructor(client: GiantContextClient);
    protected request<T>(url: string, options: RequestOptions): Promise<T>;
    protected cleanParams(params: Record<string, unknown>): Record<string, unknown>;
}
/**
 * API Keys API methods
 */
declare class APIKeysResource extends BaseResource {
    /**
     * List your own API keys across organizations; never returns the secret value
     * @method GET /me/api-keys
     */
    listMyApiKeys: ({ page, pageSize, lite, sort, search, name, organizationId, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        organizationId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            name: unknown;
            keyPrefix: unknown;
            organizationId: unknown;
            createdAt: unknown;
            lastUsedAt: unknown;
            expiresAt: unknown;
            createdBy: unknown;
            createdByName: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List all API keys in an organization; metadata only, no secret values
     * @method GET /organizations/{organizationId}/api-keys
     */
    listOrganizationApiKeys: ({ organizationId, page, pageSize, lite, sort, search, name, userId, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        userId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Analytics API methods
 */
declare class AnalyticsResource extends BaseResource {
    /**
     * Run an analytics report
     * @method GET /organizations/{organizationId}/analytics/reports
     */
    getAnalyticsReport: ({ organizationId, page, pageSize, lite, dimension, projectId, appId, startDate, endDate, interval, field, limit, action, appSlug, appType, browser, category, channel, city, contentType, countryCode, deviceType, endpoint, entityType, hostname, httpMethod, kind, locale, mimeType, model, os, outcome, part, payments, platform, project, projectSlug, rating, referrer, region, resource, resourceType, role, sign_ups, source, sourceType, status, statusCode, submissions, tag, template, type, utm_campaign, utm_content, utm_medium, utm_source, utm_term, writer, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        dimension: string;
        projectId?: string;
        appId?: string;
        startDate?: string;
        endDate?: string;
        interval?: string;
        field?: string;
        limit?: string;
        action?: string;
        appSlug?: string;
        appType?: string;
        browser?: string;
        category?: string;
        channel?: string;
        city?: string;
        contentType?: string;
        countryCode?: string;
        deviceType?: string;
        endpoint?: string;
        entityType?: string;
        hostname?: string;
        httpMethod?: string;
        kind?: string;
        locale?: string;
        mimeType?: string;
        model?: string;
        os?: string;
        outcome?: string;
        part?: string;
        payments?: string;
        platform?: string;
        project?: string;
        projectSlug?: string;
        rating?: string;
        referrer?: string;
        region?: string;
        resource?: string;
        resourceType?: string;
        role?: string;
        sign_ups?: string;
        source?: string;
        sourceType?: string;
        status?: string;
        statusCode?: string;
        submissions?: string;
        tag?: string;
        template?: string;
        type?: string;
        utm_campaign?: string;
        utm_content?: string;
        utm_medium?: string;
        utm_source?: string;
        utm_term?: string;
        writer?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * App Members API methods
 */
declare class AppMembersResource extends BaseResource {
    /**
     * Get an app member by ID
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members/{memberId}
     */
    getAppMember: ({ organizationId, projectId, appId, memberId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        memberId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectAppId: string;
        userId: string;
        role: "admin" | "editor" | "viewer" | "sender";
        title?: string;
        invitedBy?: string;
        joinedAt?: string;
        createdAt: string;
        updatedAt: string;
        user?: {
            name: string;
            email: string;
            avatarUrl?: string;
        };
    }>;
    /**
     * List an app's members
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members
     */
    listAppMembers: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, role, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        role?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectAppId: unknown;
            userId: unknown;
            role: unknown;
            title?: unknown;
            invitedBy?: unknown;
            joinedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            user?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Bug Reports API methods
 */
declare class BugReportsResource extends BaseResource {
    /**
     * List bug reports you filed, with severity, status and GitHub issue link
     * @method GET /me/bug-reports
     */
    listMyBugReports: ({ page, pageSize, lite, sort, search, status, severity, source, reportCount, createdAt, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        severity?: string;
        source?: string;
        reportCount?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            signature: unknown;
            title: unknown;
            description: unknown;
            stepsToReproduce: unknown;
            expectedBehavior: unknown;
            actualBehavior: unknown;
            source: unknown;
            status: unknown;
            severity: unknown;
            browserInfo: unknown;
            pageUrl: unknown;
            reportCount: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            githubIssueUrl: unknown;
            githubIssueNumber: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List comments for a bug report
     * @method GET /me/bug-reports/{bugReportId}/comments
     */
    listBugReportComments: ({ bugReportId, page, pageSize, lite, sort, search, author, source, createdAt, }: {
        bugReportId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        author?: string;
        source?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            comment: unknown;
            author: unknown;
            createdAt: unknown;
            source: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Builder API methods
 */
declare class BuilderResource extends BaseResource {
    /**
     * Delete an element from a document
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/delete
     */
    deleteElement: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            elementId: string;
        };
    }, call?: CallOptions) => Promise<{
        element: {
            id: string;
            markup: string;
            words: Record<string, unknown>;
        };
    }>;
    /**
     * Add an element to a document
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/insert
     */
    insertElement: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            type?: string;
            html?: string;
            settings?: Record<string, unknown>;
            lists?: Record<string, unknown>;
            attributes?: Record<string, unknown>;
            words?: Record<string, unknown>;
            intoId?: string;
            afterId?: string;
            beforeId?: string;
        };
    }, call?: CallOptions) => Promise<{
        element: {
            id: string;
            markup: string;
            words: Record<string, unknown>;
        };
    }>;
    /**
     * Change an element's attributes or words
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/update
     */
    updateElement: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            elementId: string;
            attributes?: Record<string, unknown>;
            words?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<{
        element: {
            id: string;
            markup: string;
            words: Record<string, unknown>;
        };
    }>;
    /**
     * Move an element within its document
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/move
     */
    moveElement: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            elementId: string;
            intoId?: string;
            afterId?: string;
            beforeId?: string;
        };
    }, call?: CallOptions) => Promise<{
        element: {
            id: string;
            markup: string;
            words: Record<string, unknown>;
        };
    }>;
    /**
     * Set content visibility
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/visibility
     */
    setContentVisibility: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "developer_doc" | "developers_landing" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_post";
            contentId: string;
            isListed?: boolean;
            requiresViewerAuth?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        contentType: string;
        contentId: string;
        isListed: boolean;
        requiresViewerAuth: boolean;
    }>;
    /**
     * Unpublish content
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/unpublish
     */
    unpublishContent: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "developer_doc" | "developers_landing" | "email" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post";
            contentId: string;
        };
    }, call?: CallOptions) => Promise<{
        contentType: string;
        contentId: string;
        status: string;
        alreadyInState: boolean;
        scheduledPublishAt?: string | null;
    }>;
    /**
     * List document kinds and their fields
     * @method GET /organizations/{organizationId}/projects/{projectId}/content/register
     */
    getContentRegister: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        kinds: Array<{
            contentType: unknown;
            label: unknown;
            appType: unknown;
            offers: unknown;
            create: unknown;
            meta: unknown;
        }>;
    }>;
    /**
     * Get a document's outline
     * @method GET /organizations/{organizationId}/projects/{projectId}/content/outline
     */
    getContentOutline: ({ organizationId, projectId, contentType, contentId, elementId, }: {
        organizationId: string;
        projectId: string;
        contentType: string;
        contentId: string;
        elementId?: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        name: string;
        updatedAt: string;
        outline: Array<{
            id: unknown;
            section: unknown;
            opens: unknown;
            size: unknown;
        }>;
        element: {
            id: string;
            markup: string;
            words: Record<string, unknown>;
        } | null;
    }>;
    /**
     * Publish content
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/publish
     */
    publishContent: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "developer_doc" | "developers_landing" | "email" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post";
            contentId: string;
            publishAt?: string | null;
        };
    }, call?: CallOptions) => Promise<{
        contentType: string;
        contentId: string;
        status: string;
        alreadyInState: boolean;
        scheduledPublishAt?: string | null;
    }>;
    /**
     * Find a string or a block type inside content
     * @method GET /organizations/{organizationId}/projects/{projectId}/content/search
     */
    searchContent: ({ organizationId, projectId, query, blockTypes, contentTypes, status, limit, }: {
        organizationId: string;
        projectId: string;
        query?: string;
        blockTypes?: string[];
        contentTypes?: string[];
        status?: string;
        limit?: string;
    }, call?: CallOptions) => Promise<{
        matches: Array<{
            contentId: unknown;
            contentType: unknown;
            name: unknown;
            slug: unknown;
            sectionId: unknown;
            columnId: unknown;
            sectionRole: unknown;
            blockId: unknown;
            blockType: unknown;
            matchIn: unknown;
            field: unknown;
            locale: unknown;
            snippet: unknown;
        }>;
        count: number;
        total: number;
        truncated: boolean;
    }>;
    /**
     * List an app's documents of one kind
     * @method GET /organizations/{organizationId}/projects/{projectId}/content/list
     */
    listContents: ({ organizationId, projectId, page, pageSize, lite, contentType, appId, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        contentType: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Read a document's words as Markdown
     * @method GET /organizations/{organizationId}/projects/{projectId}/content/text
     */
    getContentText: ({ organizationId, projectId, contentType, contentId, }: {
        organizationId: string;
        projectId: string;
        contentType: string;
        contentId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        contentId: string;
        locale: string;
        markdown: string;
    }>;
    /**
     * Get a document to edit
     * @method GET /organizations/{organizationId}/projects/{projectId}/content
     */
    getContent: ({ organizationId, projectId, contentType, contentId, }: {
        organizationId: string;
        projectId: string;
        contentType: string;
        contentId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Create a document of any kind
     * @method POST /organizations/{organizationId}/projects/{projectId}/content
     */
    createContent: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "developer_doc" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "website_page" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            appId: string;
            fields: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Replace a document's whole markup
     * @method PUT /organizations/{organizationId}/projects/{projectId}/content
     */
    updateContent: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            html: string;
            locales?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * Delete a document
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/content
     */
    deleteContent: ({ organizationId, projectId, contentType, contentId, }: {
        organizationId: string;
        projectId: string;
        contentType: string;
        contentId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Change a document's fields
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/content
     */
    updateContentMeta: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
            fields: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
}
/**
 * CRM API methods
 */
declare class CRMResource extends BaseResource {
    /**
     * Get a CRM activity
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities/{activityId}
     */
    getCrmActivity: ({ organizationId, projectId, appId, activityId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        activityId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        contactId?: string | null;
        companyId?: string | null;
        dealId?: string | null;
        writtenBy?: string | null;
        description: string;
        data?: Record<string, unknown>;
        createdAt: string;
        contact?: {
            id: string;
            firstName: string;
            lastName: string;
        } | null;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * List a CRM app's activities
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
     */
    listCrmActivities: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, contactId, companyId, dealId, writtenBy, createdAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        contactId?: string;
        companyId?: string;
        dealId?: string;
        writtenBy?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            contactId?: unknown;
            companyId?: unknown;
            dealId?: unknown;
            writtenBy?: unknown;
            description: unknown;
            data?: unknown;
            createdAt: unknown;
            contact?: unknown;
            company?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Log a CRM activity
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
     */
    logCrmActivity: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            description: string;
            writtenBy?: string;
            contactId?: string;
            companyId?: string;
            data?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * List a company's CRM activities
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/activities
     */
    listCrmCompanyActivities: ({ organizationId, projectId, appId, companyId, page, pageSize, lite, sort, search, writtenBy, contactId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        companyId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        writtenBy?: string;
        contactId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            contactId?: unknown;
            companyId?: unknown;
            dealId?: unknown;
            writtenBy?: unknown;
            description: unknown;
            data?: unknown;
            createdAt: unknown;
            contact?: unknown;
            company?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List a company's CRM contacts
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/contacts
     */
    listCrmCompanyContacts: ({ organizationId, projectId, appId, companyId, page, pageSize, lite, sort, search, status, source, title, department, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        companyId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        source?: string;
        title?: string;
        department?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            firstName: unknown;
            lastName: unknown;
            email?: unknown;
            emailSubscribed: unknown;
            phone?: unknown;
            title?: unknown;
            department?: unknown;
            status: unknown;
            source?: unknown;
            properties?: unknown;
            tags: unknown;
            locale?: unknown;
            lastActivityAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            company?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List the activity of a company's people
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/edges
     */
    listCrmCompanyTimeline: ({ organizationId, projectId, appId, companyId, page, pageSize, lite, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        companyId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            at: unknown;
            actorType: unknown;
            actorId: unknown;
            objectType?: unknown;
            objectId?: unknown;
            statement: unknown;
            facts?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get a CRM company
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}
     */
    getCrmCompany: ({ organizationId, projectId, appId, companyId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        companyId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        website?: string | null;
        industry?: string | null;
        size?: "1-10" | "11-50" | "51-200" | "201-500" | "500+" | null;
        annualRevenue?: number | null;
        phone?: string | null;
        email?: string | null;
        logoFileId?: string | null;
        address?: {
            street?: string;
            city?: string;
            state?: string;
            country?: string;
            postalCode?: string;
        };
        properties?: Record<string, unknown>;
        tags: Array<string>;
        contactCount?: number;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List CRM companies
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies
     */
    listCrmCompanies: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, industry, size, email, website, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        industry?: string;
        size?: string;
        email?: string;
        website?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            website?: unknown;
            industry?: unknown;
            size?: unknown;
            annualRevenue?: unknown;
            phone?: unknown;
            email?: unknown;
            logoFileId?: unknown;
            address?: unknown;
            properties?: unknown;
            tags: unknown;
            contactCount?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get a CRM deal
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
     */
    getCrmDeal: ({ organizationId, projectId, appId, dealId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        dealId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        amount: number | null;
        currency: string;
        stage: string;
        outcome: "open" | "won" | "lost";
        companyId: string | null;
        personId: string | null;
        expectedClose: string | null;
        closedAt: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
        person?: {
            id: string;
            firstName: string | null;
            lastName: string | null;
        } | null;
    }>;
    /**
     * Delete deal
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
     */
    deleteCrmDeal: ({ organizationId, projectId, appId, dealId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        dealId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update deal
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
     */
    updateCrmDeal: ({ organizationId, projectId, appId, dealId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        dealId: string;
        data: {
            name?: string;
            amount?: number | null;
            currency?: string;
            stage?: string;
            outcome?: "open" | "won" | "lost";
            expectedClose?: string | null;
            companyId?: string | null;
            personId?: string | null;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        amount: number | null;
        currency: string;
        stage: string;
        outcome: "open" | "won" | "lost";
        companyId: string | null;
        personId: string | null;
        expectedClose: string | null;
        closedAt: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
        person?: {
            id: string;
            firstName: string | null;
            lastName: string | null;
        } | null;
    }>;
    /**
     * List CRM deals
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals
     */
    listCrmDeals: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, stage, outcome, companyId, personId, expectedClose, closedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        stage?: string;
        outcome?: string;
        companyId?: string;
        personId?: string;
        expectedClose?: string;
        closedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            amount: unknown;
            currency: unknown;
            stage: unknown;
            outcome: unknown;
            companyId: unknown;
            personId: unknown;
            expectedClose: unknown;
            closedAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            company?: unknown;
            person?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create deal
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals
     */
    createCrmDeal: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            amount?: number;
            currency?: string;
            stage?: string;
            expectedClose?: string;
            companyId?: string;
            personId?: string;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Report a CRM app's deals
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/report
     */
    getCrmDealReport: ({ organizationId, projectId, appId, startDate, endDate, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        startDate?: string;
        endDate?: string;
    }, call?: CallOptions) => Promise<{
        startDate: string | null;
        endDate: string | null;
        stages: Array<{
            key: unknown;
            name: unknown;
            count: unknown;
            totals: unknown;
        }>;
        won: {
            count: number;
            totals: Array<unknown>;
        };
        lost: {
            count: number;
            totals: Array<unknown>;
        };
    }>;
}
/**
 * Chat API methods
 */
declare class ChatResource extends BaseResource {
    /**
     * Get a chat conversation
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}
     */
    getChatConversation: ({ organizationId, projectId, appId, conversationId, cursor, cursorId, direction, limit, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        conversationId: string;
        cursor?: string;
        cursorId?: string;
        direction?: string;
        limit?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId?: string | null;
        userId?: string | null;
        visitorId?: string | null;
        title?: string | null;
        messageCount: number;
        positiveFeedbackCount?: number;
        negativeFeedbackCount?: number;
        escalationCount?: number;
        latestEscalationStatus?: "collecting_contact" | "collecting_summary" | "submitted" | "cancelled" | "answered" | null;
        heldByUserId?: string | null;
        visitorTyping?: boolean;
        createdAt: string;
        updatedAt: string;
        messages: Array<{
            id: unknown;
            conversationId: unknown;
            role: unknown;
            content: unknown;
            reply?: unknown;
            toolCalls?: unknown;
            sources?: unknown;
            feedback?: unknown;
            createdAt: unknown;
        }>;
        escalations: Array<{
            id: unknown;
            status: unknown;
            email?: unknown;
            submittedAt?: unknown;
            visitorEmail?: unknown;
            summary?: unknown;
            currentUrl?: unknown;
            notificationSentAt?: unknown;
            notificationError?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        hasMore: boolean;
        heldAt?: string | null;
    }>;
    /**
     * Reply into a chat conversation as a human operator
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/reply
     */
    replyToChatConversation: ({ organizationId, projectId, appId, conversationId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        conversationId: string;
        data: {
            content: string;
            onlyIfFree?: boolean;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Take over a chat conversation from the AI
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
     */
    takeOverChatConversation: ({ organizationId, projectId, appId, conversationId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        conversationId: string;
    }, call?: CallOptions) => Promise<{
        heldByUserId: string | null;
        heldAt: string | null;
    }>;
    /**
     * Release a chat conversation back to the AI
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
     */
    releaseChatConversation: ({ organizationId, projectId, appId, conversationId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        conversationId: string;
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get a chat visitor's activity trail
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/timeline
     */
    getChatConversationTimeline: ({ organizationId, projectId, appId, conversationId, page, pageSize, lite, limit, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        conversationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        limit?: number;
    }, call?: CallOptions) => Promise<Array<{
        id: string;
        projectId: string;
        at: string;
        actorType: "visitor" | "user" | "email";
        actorId: string;
        objectType?: string | null;
        objectId?: string | null;
        statement: string;
        facts?: Record<string, unknown>;
    }>>;
    /**
     * List chat conversations
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations
     */
    listChatConversations: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, visitorId, userId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        visitorId?: string;
        userId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId?: unknown;
            userId?: unknown;
            visitorId?: unknown;
            title?: unknown;
            messageCount?: unknown;
            positiveFeedbackCount?: unknown;
            negativeFeedbackCount?: unknown;
            escalationCount?: unknown;
            latestEscalationStatus?: unknown;
            heldByUserId?: unknown;
            visitorTyping?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get the chat a chat app shows on a site
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/document
     */
    getChatDocument: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * List chat escalations
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/escalations
     */
    listChatEscalations: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, status, visitorEmail, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        visitorEmail?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            conversationId: unknown;
            status: unknown;
            visitorEmail?: unknown;
            visitorPhone?: unknown;
            visitorName?: unknown;
            summary?: unknown;
            currentUrl?: unknown;
            submittedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Collections API methods
 */
declare class CollectionsResource extends BaseResource {
    /**
     * Read one item of a collection
     * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
     */
    getCollectionItem: ({ organizationId, projectId, collectionKey, itemId, appId, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        itemId: string;
        appId?: string;
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * Remove an item from a collection
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
     */
    deleteCollectionItem: ({ organizationId, projectId, collectionKey, itemId, appId, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        itemId: string;
        appId?: string;
    }, call?: CallOptions) => Promise<{
        deleted: "true";
    }>;
    /**
     * Change an item of a collection
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
     */
    updateCollectionItem: ({ organizationId, projectId, collectionKey, itemId, data, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        itemId: string;
        data: {
            appId?: string;
            item: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * List a collection's readers
     * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/readers
     */
    listCollectionReaders: ({ organizationId, projectId, collectionKey, page, pageSize, lite, handle, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        handle?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            appId: unknown;
            appType: unknown;
            kind: unknown;
            id: unknown;
            handles: unknown;
            recordedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List a collection's items
     * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
     */
    listCollectionItems: ({ organizationId, projectId, collectionKey, page, pageSize, lite, appId, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        appId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Add an item to a collection
     * @method POST /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
     */
    createCollectionItem: ({ organizationId, projectId, collectionKey, data, }: {
        organizationId: string;
        projectId: string;
        collectionKey: string;
        data: {
            appId?: string;
            item: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Read the collection register
     * @method GET /organizations/{organizationId}/projects/{projectId}/collections
     */
    getCollectionRegister: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        collections: Array<{
            key: unknown;
            owner: unknown;
            label: unknown;
            description: unknown;
            fields: unknown;
            readers: unknown;
            scope: unknown;
            visibility: unknown;
            available: unknown;
            writes: unknown;
            writePermissions: unknown;
            address?: unknown;
            display?: unknown;
            authored?: unknown;
        }>;
        scope: {
            site: unknown;
            page: unknown;
        };
    }>;
}
/**
 * Content Versions API methods
 */
declare class ContentVersionsResource extends BaseResource {
    /**
     * Restore a content version
     * @method POST /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}/restore
     */
    restoreContentVersion: ({ organizationId, projectId, versionId, }: {
        organizationId: string;
        projectId: string;
        versionId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        contentId: string;
        restoredFromVersion: number;
        newVersion: number;
    }>;
    /**
     * Get a content version
     * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}
     */
    getContentVersion: ({ organizationId, projectId, versionId, }: {
        organizationId: string;
        projectId: string;
        versionId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        contentType: string;
        contentId: string;
        version: number;
        source: string;
        createdBy: string | null;
        createdByName: string | null;
        summary: string | null;
        createdAt: string;
        content: Array<Record<string, unknown>>;
        document: {
            html?: string | null;
            locales?: unknown;
            title?: unknown;
            excerpt?: unknown;
            subject?: unknown;
            preheader?: unknown;
        } | null;
    }>;
    /**
     * List a document's version history
     * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions
     */
    listContentVersions: ({ organizationId, projectId, page, pageSize, lite, sort, search, source, createdBy, version, createdAt, contentType, contentId, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        source?: string;
        createdBy?: string;
        version?: string;
        createdAt?: string;
        contentType: string;
        contentId: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            contentType: unknown;
            contentId: unknown;
            version: unknown;
            source: unknown;
            createdBy: unknown;
            createdByName: unknown;
            summary: unknown;
            createdAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Developers API methods
 */
declare class DevelopersResource extends BaseResource {
    /**
     * Get one category's own fields
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
     */
    getDevelopersDocCategory: ({ organizationId, projectId, appId, categoryId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * Delete developer doc category
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
     */
    deleteDevelopersDocCategory: ({ organizationId, projectId, appId, categoryId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Edit a developer docs category's text
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
     */
    updateDevelopersDocCategoryMeta: ({ organizationId, projectId, appId, categoryId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
        data: {
            name?: string;
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * List developer docs categories
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
     */
    listDevelopersDocCategories: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, slug, icon, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        slug?: string;
        icon?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a developer docs category
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
     */
    createDevelopersDocCategory: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            title?: unknown;
            slug: string;
            description?: unknown;
            parentId?: string | null;
            order?: number;
            icon?: string | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get one doc with its markup, copy, page fields and shell
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
     */
    getDevelopersDoc: ({ organizationId, projectId, appId, docId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        docId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete developer doc
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
     */
    deleteDevelopersDoc: ({ organizationId, projectId, appId, docId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        docId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a developer doc's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
     */
    updateDevelopersDocMeta: ({ organizationId, projectId, appId, docId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        docId: string;
        data: {
            name?: string;
            websiteAppId?: string | null;
            categoryIds?: Array<string>;
            order?: number;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        title?: unknown;
        slug: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        excerpt?: unknown;
        status: "draft" | "published";
        isListed: boolean;
        order: number;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        featuredImageUrl?: string | null;
        tags?: Array<string>;
        websiteAppId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        draftId?: string | null;
        createdAt: string;
        updatedAt: string;
        publishedAt?: string | null;
        categoryIds?: Array<string>;
        url?: string;
    }>;
    /**
     * List docs in a developer portal, newest first
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
     */
    listDevelopersDocs: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, status, isListed, categoryId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        isListed?: string;
        categoryId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            title?: unknown;
            slug: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            excerpt?: unknown;
            status: unknown;
            isListed: unknown;
            order: unknown;
            seo?: unknown;
            featuredImageUrl?: unknown;
            tags?: unknown;
            websiteAppId?: unknown;
            layoutId?: unknown;
            headerId?: unknown;
            footerId?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            publishedAt?: unknown;
            categoryIds?: unknown;
            url?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a doc, empty or holding its markup; slug must be unique, status defaults to draft
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
     */
    createDevelopersDoc: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            title?: unknown;
            slug: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
            excerpt?: unknown;
            status?: "draft" | "published";
            isListed?: boolean;
            order?: number;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            featuredImageUrl?: string | null;
            tags?: Array<string>;
            websiteAppId?: string | null;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            categoryIds?: Array<string>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Update the developer portal landing page's title, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/landing
     */
    updateDevelopersLandingMeta: ({ organizationId, projectId, appId, data, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            websiteAppId?: string | null;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        id?: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        isListed?: boolean;
        draftId?: string | null;
        websiteAppId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        slug?: string;
        title?: string | Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        excerpt?: string | Record<string, unknown> | null;
        tags?: Array<string> | null;
        featuredImageUrl?: null | string;
        backgroundColor?: null | string;
    }>;
    /**
     * Get the SDK and OpenAPI sync status and recent runs; diagnostic only, starts nothing
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/sync-logs
     */
    getDevelopersSyncLogs: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        logs: Array<{
            id: unknown;
            source: unknown;
            eventType: unknown;
            language: unknown;
            message: unknown;
            commitSha: unknown;
            metadata: unknown;
            createdAt: unknown;
        }>;
        openapiLastSyncedAt: string | null;
        sdkLastSyncedAt: string | null;
    }>;
}
/**
 * Drafts API methods
 */
declare class DraftsResource extends BaseResource {
    /**
     * Unarchive a draft
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/unarchive
     */
    unarchiveDraft: ({ organizationId, projectId, draftId, }: {
        organizationId: string;
        projectId: string;
        draftId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string | null;
        name?: string | null;
        prompt: string;
        status: unknown;
        aiResponse?: string | null;
        toolCalls?: Array<unknown>;
        sources?: Array<unknown>;
        createdResourceId?: string | null;
        contentType?: string | null;
        createdResourceType?: string | null;
        rejectionReason?: string | null;
        errorMessage?: string | null;
        content?: unknown | null;
        previewImageUrl?: string | null;
        qualityScore?: number | null;
        qualityIssues?: Array<unknown> | null;
        createdBy?: string | null;
        reviewedBy?: string | null;
        reviewedAt?: string | null;
        appSlug?: string | null;
        liveOnAccept?: boolean;
        packageId?: string | null;
        packageName?: string | null;
        pendingDependencyCount?: number;
        draftPackage?: {
            id: string;
            organizationId: string;
            projectId: string;
            sourceType?: string | null;
            sourceId?: string | null;
            name?: string | null;
            status: "active" | "resolved" | "archived";
            metadata: Record<string, unknown>;
            createdBy?: string | null;
            createdAt: string;
            updatedAt: string;
        } | null;
        dependencies?: Array<{
            id: unknown;
            dependentDraftId: unknown;
            requiredDraftId: unknown;
            dependencyType: unknown;
            blockedAction: unknown;
            status: unknown;
            metadata: unknown;
            satisfiedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        isEdit?: boolean;
        itemContentTypes?: Array<string>;
        ideaName?: string | null;
        ideaDescription?: string | null;
        items?: Array<{
            id: unknown;
            draftId: unknown;
            contentType: unknown;
            resourceTable: unknown;
            resourceId: unknown;
            sourceId?: unknown;
            position: unknown;
            status: unknown;
            name?: unknown;
            previewImageUrl?: unknown;
            metadata?: unknown;
            linkedFrom?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        itemCount?: number;
        archivedAt?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Archive a draft
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/archive
     */
    archiveDraft: ({ organizationId, projectId, draftId, }: {
        organizationId: string;
        projectId: string;
        draftId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string | null;
        name?: string | null;
        prompt: string;
        status: unknown;
        aiResponse?: string | null;
        toolCalls?: Array<unknown>;
        sources?: Array<unknown>;
        createdResourceId?: string | null;
        contentType?: string | null;
        createdResourceType?: string | null;
        rejectionReason?: string | null;
        errorMessage?: string | null;
        content?: unknown | null;
        previewImageUrl?: string | null;
        qualityScore?: number | null;
        qualityIssues?: Array<unknown> | null;
        createdBy?: string | null;
        reviewedBy?: string | null;
        reviewedAt?: string | null;
        appSlug?: string | null;
        liveOnAccept?: boolean;
        packageId?: string | null;
        packageName?: string | null;
        pendingDependencyCount?: number;
        draftPackage?: {
            id: string;
            organizationId: string;
            projectId: string;
            sourceType?: string | null;
            sourceId?: string | null;
            name?: string | null;
            status: "active" | "resolved" | "archived";
            metadata: Record<string, unknown>;
            createdBy?: string | null;
            createdAt: string;
            updatedAt: string;
        } | null;
        dependencies?: Array<{
            id: unknown;
            dependentDraftId: unknown;
            requiredDraftId: unknown;
            dependencyType: unknown;
            blockedAction: unknown;
            status: unknown;
            metadata: unknown;
            satisfiedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        isEdit?: boolean;
        itemContentTypes?: Array<string>;
        ideaName?: string | null;
        ideaDescription?: string | null;
        items?: Array<{
            id: unknown;
            draftId: unknown;
            contentType: unknown;
            resourceTable: unknown;
            resourceId: unknown;
            sourceId?: unknown;
            position: unknown;
            status: unknown;
            name?: unknown;
            previewImageUrl?: unknown;
            metadata?: unknown;
            linkedFrom?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        itemCount?: number;
        archivedAt?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Draft AI edits to existing content
     * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/edit
     */
    generateEditDraft: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            prompt: string;
            resourceId: string;
            appId?: string;
            contentType?: string;
            packageId?: string;
            draftPackage?: {
                id?: string;
                name?: string;
                sourceType?: string;
                sourceId?: string;
                metadata?: Record<string, unknown>;
            };
            dependencies?: Array<{
                requiredDraftId: unknown;
                dependencyType?: unknown;
                blockedAction?: unknown;
                metadata?: unknown;
            }>;
        };
    }, call?: CallOptions) => Promise<{
        draftId: string;
        status: unknown;
        packageId?: string | null;
    }>;
    /**
     * Get a draft and its build status
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
     */
    getDraft: ({ organizationId, projectId, draftId, lite, }: {
        organizationId: string;
        projectId: string;
        draftId: string;
        lite?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string | null;
        name?: string | null;
        prompt: string;
        status: unknown;
        aiResponse?: string | null;
        toolCalls?: Array<unknown>;
        sources?: Array<unknown>;
        createdResourceId?: string | null;
        contentType?: string | null;
        createdResourceType?: string | null;
        rejectionReason?: string | null;
        errorMessage?: string | null;
        content?: unknown | null;
        previewImageUrl?: string | null;
        qualityScore?: number | null;
        qualityIssues?: Array<unknown> | null;
        createdBy?: string | null;
        reviewedBy?: string | null;
        reviewedAt?: string | null;
        appSlug?: string | null;
        liveOnAccept?: boolean;
        packageId?: string | null;
        packageName?: string | null;
        pendingDependencyCount?: number;
        draftPackage?: {
            id: string;
            organizationId: string;
            projectId: string;
            sourceType?: string | null;
            sourceId?: string | null;
            name?: string | null;
            status: "active" | "resolved" | "archived";
            metadata: Record<string, unknown>;
            createdBy?: string | null;
            createdAt: string;
            updatedAt: string;
        } | null;
        dependencies?: Array<{
            id: unknown;
            dependentDraftId: unknown;
            requiredDraftId: unknown;
            dependencyType: unknown;
            blockedAction: unknown;
            status: unknown;
            metadata: unknown;
            satisfiedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        isEdit?: boolean;
        itemContentTypes?: Array<string>;
        ideaName?: string | null;
        ideaDescription?: string | null;
        items?: Array<{
            id: unknown;
            draftId: unknown;
            contentType: unknown;
            resourceTable: unknown;
            resourceId: unknown;
            sourceId?: unknown;
            position: unknown;
            status: unknown;
            name?: unknown;
            previewImageUrl?: unknown;
            metadata?: unknown;
            linkedFrom?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        itemCount?: number;
        archivedAt?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Delete a draft
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
     */
    deleteDraft: ({ organizationId, projectId, draftId, }: {
        organizationId: string;
        projectId: string;
        draftId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Draft new content from a prompt
     * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/new
     */
    generateNewDraft: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            prompt: string;
            appId?: string;
            contentType?: string;
            featuredContent?: {
                contentType: "website_post" | "website_page" | "kb_article";
                id: string;
            };
            packageId?: string;
            draftPackage?: {
                id?: string;
                name?: string;
                sourceType?: string;
                sourceId?: string;
                metadata?: Record<string, unknown>;
            };
            dependencies?: Array<{
                requiredDraftId: unknown;
                dependencyType?: unknown;
                blockedAction?: unknown;
                metadata?: unknown;
            }>;
            resourceId?: unknown;
        };
    }, call?: CallOptions) => Promise<{
        draftId: string;
        status: unknown;
        packageId?: string | null;
    }>;
    /**
     * Create a copy-on-write draft of existing content for manual editing, no AI
     * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/edit
     */
    createEditDraft: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "social_post" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            resourceId: string;
            prompt?: string;
        };
    }, call?: CallOptions) => Promise<{
        draftId: string;
        status: unknown;
        packageId?: string | null;
    }>;
    /**
     * List a project's drafts
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts
     */
    listDrafts: ({ organizationId, projectId, page, pageSize, lite, sort, search, status, name, prompt, contentType, createdAt, updatedAt, includeArchived, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        name?: string;
        prompt?: string;
        contentType?: string;
        createdAt?: string;
        updatedAt?: string;
        includeArchived?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            projectId: unknown;
            appId?: unknown;
            name?: unknown;
            prompt: unknown;
            status: unknown;
            aiResponse?: unknown;
            toolCalls?: unknown;
            sources?: unknown;
            createdResourceId?: unknown;
            contentType?: unknown;
            createdResourceType?: unknown;
            rejectionReason?: unknown;
            errorMessage?: unknown;
            content?: unknown;
            previewImageUrl?: unknown;
            qualityScore?: unknown;
            qualityIssues?: unknown;
            createdBy?: unknown;
            reviewedBy?: unknown;
            reviewedAt?: unknown;
            appSlug?: unknown;
            liveOnAccept?: unknown;
            packageId?: unknown;
            packageName?: unknown;
            pendingDependencyCount?: unknown;
            draftPackage?: unknown;
            dependencies?: unknown;
            isEdit?: unknown;
            itemContentTypes?: unknown;
            ideaName?: unknown;
            ideaDescription?: unknown;
            items?: unknown;
            itemCount?: unknown;
            archivedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Email API methods
 */
declare class EmailResource extends BaseResource {
    /**
     * Send transactional email
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/actions/send
     */
    sendTransactionalEmail: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            emailSlug: string;
            to: string;
            variables?: Record<string, unknown>;
            locale?: string;
            skipTracking?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        success: boolean;
        error?: string;
    }>;
    /**
     * Get a contact's email timeline
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/contacts/{contactId}/timeline
     */
    getContactEmailTimeline: ({ organizationId, projectId, appId, contactId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        contactId: string;
    }, call?: CallOptions) => Promise<{
        contactId: string;
        draftId: string | null;
        entries: Array<{
            send: unknown;
            emailName: unknown;
            emailSlug: unknown;
            stats: unknown;
            replies: unknown;
        }>;
    }>;
    /**
     * Get one email with its markup, copy, subject and status
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
     */
    getEmail: ({ organizationId, projectId, appId, emailId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        emailId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete email
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
     */
    deleteEmail: ({ organizationId, projectId, appId, emailId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        emailId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update an email's name, slug, subject, preheader, send-trigger sentence, header and footer, not its markup or status
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
     */
    updateEmailMeta: ({ organizationId, projectId, appId, emailId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        emailId: string;
        data: {
            name?: string;
            slug?: string;
            subject?: unknown | null;
            preheader?: unknown | null;
            triggerDescription?: string | null;
            headerId?: string | null;
            footerId?: string | null;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        slug: string;
        subject?: unknown | null;
        preheader?: unknown | null;
        triggerDescription?: string | null;
        status: "draft" | "published";
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        compiledHtml?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        draftId?: string | null;
        requiredByCode?: boolean;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List emails in an email app, A to Z by name unless sorted
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails
     */
    listEmails: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, status, slug, name, headerId, footerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        slug?: string;
        name?: string;
        headerId?: string;
        footerId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            slug: unknown;
            subject?: unknown;
            preheader?: unknown;
            triggerDescription?: unknown;
            status: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            compiledHtml?: unknown;
            headerId?: unknown;
            footerId?: unknown;
            draftId?: unknown;
            requiredByCode?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get one email footer with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
     */
    getEmailFooter: ({ organizationId, projectId, appId, footerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        footerId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete email footer
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
     */
    deleteEmailFooter: ({ organizationId, projectId, appId, footerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        footerId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List footers in an email app, A to Z by name unless sorted
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
     */
    listEmailFooters: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a reusable email footer, empty or holding its markup
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
     */
    createEmailFooter: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get one email header with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
     */
    getEmailHeader: ({ organizationId, projectId, appId, headerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        headerId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete email header
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
     */
    deleteEmailHeader: ({ organizationId, projectId, appId, headerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        headerId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List headers in an email app, A to Z by name unless sorted
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
     */
    listEmailHeaders: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a reusable email header, empty or holding its markup
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
     */
    createEmailHeader: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Cancel a newsletter
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters/{newsletterId}/cancel
     */
    cancelEmailNewsletter: ({ organizationId, projectId, appId, newsletterId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        newsletterId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        emailId: string;
        emailName: string;
        status: "waiting" | "sending" | "sent" | "cancelled";
        scheduledFor: string;
        reached: number | null;
        sent: number;
        queued: number;
        failed: number;
        cancelled: number;
        createdAt: string;
        writtenAt: string | null;
        cancelledAt: string | null;
    }>;
    /**
     * List newsletters
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters
     */
    listEmailNewsletters: ({ organizationId, projectId, appId, page, pageSize, lite, sort, emailId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        emailId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            emailId: unknown;
            emailName: unknown;
            status: unknown;
            scheduledFor: unknown;
            reached: unknown;
            sent: unknown;
            queued: unknown;
            failed: unknown;
            cancelled: unknown;
            createdAt: unknown;
            writtenAt: unknown;
            cancelledAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Send an email to the newsletter
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters
     */
    createEmailNewsletter: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            emailId: string;
            scheduledFor?: string;
            dryRun?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        dryRun: boolean;
        reaches: number;
        costCents: number;
        perDay: number;
        days: number;
        scheduledFor: string;
        newsletter: {
            id: string;
            emailId: string;
            emailName: string;
            status: "waiting" | "sending" | "sent" | "cancelled";
            scheduledFor: string;
            reached: number | null;
            sent: number;
            queued: number;
            failed: number;
            cancelled: number;
            createdAt: string;
            writtenAt: string | null;
            cancelledAt: string | null;
        } | null;
    }>;
    /**
     * Get an email send
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
     */
    getEmailSend: ({ organizationId, projectId, appId, sendId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        sendId: string;
    }, call?: CallOptions) => Promise<{
        send: {
            id: string;
            emailId: string;
            emailName?: string | null;
            contactId?: string | null;
            recipientEmail?: string | null;
            status: "planned" | "queued" | "sent" | "failed" | "cancelled";
            scheduledFor?: string | null;
            sentAt?: string | null;
            messageId?: string | null;
            locale?: string | null;
            error?: string | null;
            cancelledReason?: string | null;
            draftId?: string | null;
            metadata?: Record<string, unknown>;
            opens: number;
            clicks: number;
            bounced: boolean;
            complained: boolean;
            unsubscribed: boolean;
            delivered: boolean;
            delayed: boolean;
            failedAtProvider: boolean;
            lastOpenedAt: string | null;
            lastClickedAt: string | null;
            createdAt: string;
            updatedAt: string;
        };
        events: Array<{
            id: unknown;
            sendId: unknown;
            eventType: unknown;
            occurredAt: unknown;
            metadata?: unknown;
            createdAt: unknown;
        }>;
    }>;
    /**
     * Reschedule or cancel an email send
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
     */
    updateEmailSend: ({ organizationId, projectId, appId, sendId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        sendId: string;
        data: {
            status?: "planned" | "queued" | "cancelled";
            scheduledFor?: string | null;
            metadata?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        emailId: string;
        emailName?: string | null;
        contactId?: string | null;
        recipientEmail?: string | null;
        status: "planned" | "queued" | "sent" | "failed" | "cancelled";
        scheduledFor?: string | null;
        sentAt?: string | null;
        messageId?: string | null;
        locale?: string | null;
        error?: string | null;
        cancelledReason?: string | null;
        draftId?: string | null;
        metadata?: Record<string, unknown>;
        opens: number;
        clicks: number;
        bounced: boolean;
        complained: boolean;
        unsubscribed: boolean;
        delivered: boolean;
        delayed: boolean;
        failedAtProvider: boolean;
        lastOpenedAt: string | null;
        lastClickedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List email sends
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
     */
    listEmailSends: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, emailId, contactId, status, locale, recipientEmail, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        emailId?: string;
        contactId?: string;
        status?: string;
        locale?: string;
        recipientEmail?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            emailId: unknown;
            emailName?: unknown;
            contactId?: unknown;
            recipientEmail?: unknown;
            status: unknown;
            scheduledFor?: unknown;
            sentAt?: unknown;
            messageId?: unknown;
            locale?: unknown;
            error?: unknown;
            cancelledReason?: unknown;
            draftId?: unknown;
            metadata?: unknown;
            opens: unknown;
            clicks: unknown;
            bounced: unknown;
            complained: unknown;
            unsubscribed: unknown;
            delivered: unknown;
            delayed: unknown;
            failedAtProvider: unknown;
            lastOpenedAt: unknown;
            lastClickedAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create an email send
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
     */
    createEmailSend: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            emailId: string;
            contactId: string;
            status?: "planned" | "queued";
            scheduledFor?: string;
            locale?: string;
            metadata?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
}
/**
 * Feature Requests API methods
 */
declare class FeatureRequestsResource extends BaseResource {
    /**
     * List everyone's feature requests ranked by votes, showing whether you voted
     * @method GET /me/feature-requests/popular
     */
    listPopularFeatureRequests: ({ page, pageSize, lite, sort, search, status, priority, voteCount, createdAt, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        priority?: string;
        voteCount?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            title: unknown;
            description: unknown;
            status: unknown;
            priority: unknown;
            voteCount: unknown;
            commentCount: unknown;
            hasVoted: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List feature requests you filed, with status, vote count and GitHub issue link
     * @method GET /me/feature-requests
     */
    listMyFeatureRequests: ({ page, pageSize, lite, sort, search, status, priority, source, voteCount, createdAt, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        priority?: string;
        source?: string;
        voteCount?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            signature: unknown;
            title: unknown;
            description: unknown;
            source: unknown;
            status: unknown;
            priority: unknown;
            voteCount: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            githubIssueUrl: unknown;
            githubIssueNumber: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List comments for a feature request
     * @method GET /me/feature-requests/{featureRequestId}/comments
     */
    listFeatureRequestComments: ({ featureRequestId, page, pageSize, lite, sort, search, author, source, createdAt, }: {
        featureRequestId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        author?: string;
        source?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            comment: unknown;
            author: unknown;
            createdAt: unknown;
            source: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Forms API methods
 */
declare class FormsResource extends BaseResource {
    /**
     * Count a form's blocked submissions
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/blocked-submissions
     */
    getFormBlockedSubmissions: ({ organizationId, projectId, appId, formId, windowDays, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
        windowDays?: number;
    }, call?: CallOptions) => Promise<{
        windowDays: number;
        total: number;
        byReason: Array<{
            reason: unknown;
            count: unknown;
            lastAt: unknown;
        }>;
    }>;
    /**
     * Get one form's markup, copy and settings
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
     */
    getForm: ({ organizationId, projectId, appId, formId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete form
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
     */
    deleteForm: ({ organizationId, projectId, appId, formId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a form's name, description, settings and whether it accepts answers; not its markup or slug
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
     */
    updateFormMeta: ({ organizationId, projectId, appId, formId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
        data: {
            settings?: {
                successMessage?: string | Record<string, unknown>;
                gcUrlRedirect?: string;
                hideFormOnComplete?: boolean;
                closeDialogOnComplete?: boolean;
                submissionLimit?: "none" | "once_per_user";
                maxSubmissions?: number | null;
                fullMessage?: string | Record<string, unknown> | null;
                closedMessage?: string | Record<string, unknown> | null;
                tags?: Array<unknown>;
                source?: string;
            };
            name?: string;
            description?: string | null;
            isActive?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        slug: string;
        description?: string | null;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        settings?: {
            successMessage?: string | Record<string, unknown>;
            gcUrlRedirect?: string;
            hideFormOnComplete?: boolean;
            closeDialogOnComplete?: boolean;
            submissionLimit?: "none" | "once_per_user";
            maxSubmissions?: number | null;
            fullMessage?: string | Record<string, unknown> | null;
            closedMessage?: string | Record<string, unknown> | null;
            tags?: Array<unknown>;
            source?: string;
        };
        isActive: boolean;
        submissionCount?: number;
        draftId?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get a form submission
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions/{submissionId}
     */
    getFormSubmission: ({ organizationId, projectId, appId, formId, submissionId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
        submissionId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        formId: string;
        personId?: string | null;
        data?: Record<string, unknown>;
        metadata?: {
            userAgent?: string;
            ip?: string;
            referer?: string;
            submittedAt?: string;
            tags?: Array<unknown>;
            source?: string;
        };
        createdAt: string;
        labels?: Record<string, unknown>;
    }>;
    /**
     * Download a form's submissions as CSV
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions/export
     */
    exportFormSubmissions: ({ organizationId, projectId, appId, formId, search, createdAt, sort, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
        search?: string;
        createdAt?: string;
        sort?: string;
    }, call?: CallOptions) => Promise<{
        filename: string;
        content: string;
        count: number;
    }>;
    /**
     * List a form's submissions
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions
     */
    listFormSubmissions: ({ organizationId, projectId, appId, formId, page, pageSize, lite, sort, search, createdAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        formId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            formId: unknown;
            personId?: unknown;
            data?: unknown;
            metadata?: unknown;
            createdAt: unknown;
            labels?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List forms in a Forms app with their submission counts, A to Z by name unless sorted
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms
     */
    listForms: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, slug, isActive, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        slug?: string;
        isActive?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            slug: unknown;
            description?: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            settings?: unknown;
            isActive: unknown;
            submissionCount?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Health API methods
 */
declare class HealthResource extends BaseResource {
    /**
     * Get an LLM-generated message, proving the AI pipeline is live
     * @method GET /health/echo
     */
    getHealthEcho: (call?: CallOptions) => Promise<{
        status: string;
        message?: string;
        error?: string;
    }>;
}
/**
 * Ideas API methods
 */
declare class IdeasResource extends BaseResource {
    /**
     * Unarchive an idea
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/unarchive
     */
    unarchiveIdea: ({ organizationId, projectId, ideaId, }: {
        organizationId: string;
        projectId: string;
        ideaId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        sourceChunkId?: string;
        sourceFileId?: string;
        contentType?: string;
        targetContentType?: string;
        targetContentId?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        name?: string;
        description?: string;
        rationale?: string;
        outline?: unknown;
        featuredContentType?: "website_post" | "website_page" | "kb_article";
        featuredContentId?: string;
        priority: "high" | "medium" | "low";
        similarityScore?: number;
        status: "pending" | "approved" | "dismissed" | "drafted";
        draftId?: string;
        planId?: string;
        mindRunId?: string;
        dismissedReason?: string;
        dismissedBy?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        planStatus?: string | null;
        metadata?: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Approve an idea
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/approve
     */
    approveIdea: ({ organizationId, projectId, ideaId, data, }: {
        organizationId: string;
        projectId: string;
        ideaId: string;
        data: {
            contentType?: string;
            prompt?: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        sourceChunkId?: string;
        sourceFileId?: string;
        contentType?: string;
        targetContentType?: string;
        targetContentId?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        name?: string;
        description?: string;
        rationale?: string;
        outline?: unknown;
        featuredContentType?: "website_post" | "website_page" | "kb_article";
        featuredContentId?: string;
        priority: "high" | "medium" | "low";
        similarityScore?: number;
        status: "pending" | "approved" | "dismissed" | "drafted";
        draftId?: string;
        planId?: string;
        mindRunId?: string;
        dismissedReason?: string;
        dismissedBy?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        planStatus?: string | null;
        metadata?: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Archive an idea
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/archive
     */
    archiveIdea: ({ organizationId, projectId, ideaId, }: {
        organizationId: string;
        projectId: string;
        ideaId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        sourceChunkId?: string;
        sourceFileId?: string;
        contentType?: string;
        targetContentType?: string;
        targetContentId?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        name?: string;
        description?: string;
        rationale?: string;
        outline?: unknown;
        featuredContentType?: "website_post" | "website_page" | "kb_article";
        featuredContentId?: string;
        priority: "high" | "medium" | "low";
        similarityScore?: number;
        status: "pending" | "approved" | "dismissed" | "drafted";
        draftId?: string;
        planId?: string;
        mindRunId?: string;
        dismissedReason?: string;
        dismissedBy?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        planStatus?: string | null;
        metadata?: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Dismiss an idea
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/dismiss
     */
    dismissIdea: ({ organizationId, projectId, ideaId, data, }: {
        organizationId: string;
        projectId: string;
        ideaId: string;
        data: {
            reason?: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        sourceChunkId?: string;
        sourceFileId?: string;
        contentType?: string;
        targetContentType?: string;
        targetContentId?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        name?: string;
        description?: string;
        rationale?: string;
        outline?: unknown;
        featuredContentType?: "website_post" | "website_page" | "kb_article";
        featuredContentId?: string;
        priority: "high" | "medium" | "low";
        similarityScore?: number;
        status: "pending" | "approved" | "dismissed" | "drafted";
        draftId?: string;
        planId?: string;
        mindRunId?: string;
        dismissedReason?: string;
        dismissedBy?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        planStatus?: string | null;
        metadata?: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get an idea's rationale and outline
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}
     */
    getIdea: ({ organizationId, projectId, ideaId, }: {
        organizationId: string;
        projectId: string;
        ideaId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        sourceChunkId?: string;
        sourceFileId?: string;
        contentType?: string;
        targetContentType?: string;
        targetContentId?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        name?: string;
        description?: string;
        rationale?: string;
        outline?: unknown;
        featuredContentType?: "website_post" | "website_page" | "kb_article";
        featuredContentId?: string;
        priority: "high" | "medium" | "low";
        similarityScore?: number;
        status: "pending" | "approved" | "dismissed" | "drafted";
        draftId?: string;
        planId?: string;
        mindRunId?: string;
        dismissedReason?: string;
        dismissedBy?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        planStatus?: string | null;
        metadata?: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Where Mind stands on a project
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/status
     */
    getMindStatus: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        waiting: number;
        queueSize: number;
        held: number;
        looking: boolean;
        lookedAt: string | null;
        caughtUp: boolean;
        holdReason: string | null;
        budgetCents: number;
        spentCents: number;
    }>;
    /**
     * List Mind ideas for a project
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas
     */
    listIdeas: ({ organizationId, projectId, page, pageSize, lite, sort, search, status, priority, appId, contentType, targetContentType, operationKey, createdAt, updatedAt, includeArchived, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        priority?: string;
        appId?: string;
        contentType?: string;
        targetContentType?: string;
        operationKey?: string;
        createdAt?: string;
        updatedAt?: string;
        includeArchived?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            projectId: unknown;
            appId?: unknown;
            sourceChunkId?: unknown;
            sourceFileId?: unknown;
            contentType?: unknown;
            targetContentType?: unknown;
            targetContentId?: unknown;
            operationKey?: unknown;
            name?: unknown;
            description?: unknown;
            rationale?: unknown;
            outline?: unknown;
            featuredContentType?: unknown;
            featuredContentId?: unknown;
            priority: unknown;
            similarityScore?: unknown;
            status: unknown;
            draftId?: unknown;
            planId?: unknown;
            mindRunId?: unknown;
            dismissedReason?: unknown;
            dismissedBy?: unknown;
            heldAt?: unknown;
            archivedAt?: unknown;
            draftStatus?: unknown;
            planStatus?: unknown;
            metadata?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Start this project's idea generation now
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas
     */
    startIdeaGeneration: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        started: boolean;
        runId: string | null;
        reason: string;
        pendingChunks: number;
    }>;
}
/**
 * Invitations API methods
 */
declare class InvitationsResource extends BaseResource {
    /**
     * Resend an invitation
     * @method POST /organizations/{organizationId}/invitations/{invitationId}/resend
     */
    resendOrganizationInvitation: ({ organizationId, invitationId, }: {
        organizationId: string;
        invitationId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        email: string;
        role: "owner" | "admin" | "editor" | "viewer" | null;
        invitedBy: string;
        acceptedAt?: string;
        expiresAt: string;
        createdAt: string;
        organization?: {
            name: string;
            slug: string;
        };
        inviter?: {
            name: string;
            email: string;
        };
        emailSent?: boolean;
    }>;
    /**
     * Get an invitation by ID
     * @method GET /organizations/{organizationId}/invitations/{invitationId}
     */
    getOrganizationInvitation: ({ organizationId, invitationId, }: {
        organizationId: string;
        invitationId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        email: string;
        role: "owner" | "admin" | "editor" | "viewer" | null;
        invitedBy: string;
        acceptedAt?: string;
        expiresAt: string;
        createdAt: string;
        organization?: {
            name: string;
            slug: string;
        };
        inviter?: {
            name: string;
            email: string;
        };
        emailSent?: boolean;
    }>;
    /**
     * List organization invitations
     * @method GET /organizations/{organizationId}/invitations
     */
    listOrganizationInvitations: ({ organizationId, page, pageSize, lite, sort, search, role, email, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        role?: string;
        email?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            email: unknown;
            role: unknown;
            invitedBy: unknown;
            acceptedAt?: unknown;
            expiresAt: unknown;
            createdAt: unknown;
            organization?: unknown;
            inviter?: unknown;
            emailSent?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * KB API methods
 */
declare class KBResource extends BaseResource {
    /**
     * Get one article with its markup, copy, page fields and shell
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
     */
    getKbArticle: ({ organizationId, projectId, appId, articleId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        articleId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete KB article
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
     */
    deleteKbArticle: ({ organizationId, projectId, appId, articleId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        articleId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a knowledge base article's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
     */
    updateKbArticleMeta: ({ organizationId, projectId, appId, articleId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        articleId: string;
        data: {
            name?: string;
            websiteAppId?: string | null;
            categoryIds?: Array<string>;
            order?: number;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        name: string;
        title?: unknown;
        slug: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        excerpt?: unknown;
        status: "draft" | "published";
        isListed: boolean;
        order: number;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        tags?: Array<string>;
        featuredImageUrl?: string | null;
        websiteAppId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        draftId?: string | null;
        createdAt: string;
        updatedAt: string;
        publishedAt?: string | null;
        categoryIds?: Array<string>;
        url?: string;
    }>;
    /**
     * List articles in one KB app, newest first
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
     */
    listKbArticles: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, slug, status, isListed, categoryId, createdAt, updatedAt, publishedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        slug?: string;
        status?: string;
        isListed?: string;
        categoryId?: string;
        createdAt?: string;
        updatedAt?: string;
        publishedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            title?: unknown;
            slug: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            excerpt?: unknown;
            status: unknown;
            isListed: unknown;
            order: unknown;
            seo?: unknown;
            tags?: unknown;
            featuredImageUrl?: unknown;
            websiteAppId?: unknown;
            layoutId?: unknown;
            headerId?: unknown;
            footerId?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            publishedAt?: unknown;
            categoryIds?: unknown;
            url?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create an article, empty or holding its markup; publishing also adds it to AI chat
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
     */
    createKbArticle: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            title?: unknown;
            slug: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
            excerpt?: unknown;
            status?: "draft" | "published";
            isListed?: boolean;
            order?: number;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            tags?: Array<string>;
            featuredImageUrl?: string | null;
            websiteAppId?: string | null;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            categoryIds?: Array<string>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get a knowledge base category
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
     */
    getKbCategory: ({ organizationId, projectId, appId, categoryId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * Delete KB category
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
     */
    deleteKbCategory: ({ organizationId, projectId, appId, categoryId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a category's handle, public title and description; cannot re-slug, reorder or re-parent it
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
     */
    updateKbCategoryMeta: ({ organizationId, projectId, appId, categoryId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        categoryId: string;
        data: {
            name?: string;
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<Record<string, unknown>>;
    /**
     * List knowledge base categories
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
     */
    listKbCategories: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, slug, icon, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        slug?: string;
        icon?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a category, optionally nested under a parent; order assigned automatically
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
     */
    createKbCategory: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            title?: unknown;
            slug: string;
            description?: unknown;
            parentId?: string | null;
            order?: number;
            icon?: string | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Update the knowledge base landing page's title, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/landing
     */
    updateKbLandingMeta: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            websiteAppId?: string | null;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
    }, call?: CallOptions) => Promise<{
        id?: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        isListed?: boolean;
        draftId?: string | null;
        websiteAppId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        slug?: string;
        title?: string | Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        excerpt?: string | Record<string, unknown> | null;
        tags?: Array<string> | null;
        featuredImageUrl?: null | string;
        backgroundColor?: null | string;
    }>;
}
/**
 * Me API methods
 */
declare class MeResource extends BaseResource {
    /**
     * List your suspension appeal thread, both your messages and admin replies
     * @method GET /me/suspension-messages
     */
    listMySuspensionMessages: ({ page, pageSize, lite, sort, search, authorType, authorId, createdAt, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        authorType?: string;
        authorId?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            userId: unknown;
            authorType: unknown;
            authorId?: unknown;
            authorName?: unknown;
            message: unknown;
            createdAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List the caller's notifications, filterable by read status and type
     * @method GET /me/notifications
     */
    listMyNotifications: ({ page, pageSize, lite, sort, search, id, status, type, kind, scopeKind, scopeId, subject, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        id?: string;
        status?: string;
        type?: string;
        kind?: string;
        scopeKind?: string;
        scopeId?: string;
        subject?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            userId: unknown;
            title: unknown;
            body?: unknown;
            type: unknown;
            status: unknown;
            link?: unknown;
            data: unknown;
            kind?: unknown;
            scopeKind?: unknown;
            scopeId?: unknown;
            subject?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List my organizations
     * @method GET /me/organizations
     */
    listMyOrganizations: ({ page, pageSize, lite, sort, search, name, slug, createdAt, updatedAt, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        slug?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<Record<string, unknown>>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List my pending invitations
     * @method GET /me/invitations
     */
    listMyInvitations: ({ page, pageSize, lite, sort, role, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        role?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            email: unknown;
            role: unknown;
            invitedBy: unknown;
            acceptedAt?: unknown;
            expiresAt: unknown;
            createdAt: unknown;
            organization?: unknown;
            inviter?: unknown;
            emailSent?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List my activity
     * @method GET /me/activities
     */
    listMyActivities: ({ page, pageSize, lite, sort, search, action, resourceType, }: {
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        action?: string;
        resourceType?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            actorId?: unknown;
            actorType: unknown;
            actorName?: unknown;
            actorEmail?: unknown;
            action: unknown;
            resourceType: unknown;
            resourceId?: unknown;
            resourceName?: unknown;
            organizationId?: unknown;
            organizationName?: unknown;
            metadata?: unknown;
            createdAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get my profile and memberships
     * @method GET /me
     */
    getMe: (call?: CallOptions) => Promise<{
        id: string;
        firebaseUid: string;
        name: string;
        email: string;
        isActive: boolean;
        bio?: string;
        avatarUrl?: string;
        phone?: string;
        timezone?: string;
        locale?: string;
        themeMode?: "light" | "dark" | "system";
        permissions: Array<string>;
        isPlatformAdmin: boolean;
        organizations: Array<{
            id: unknown;
            name: unknown;
            slug: unknown;
            logoUrl?: unknown;
            memberRole: unknown;
        }>;
        projects: Array<{
            id: unknown;
            name: unknown;
            slug: unknown;
            organizationId: unknown;
            organizationSlug: unknown;
            role: unknown;
        }>;
        apps: Array<{
            id: unknown;
            slug: unknown;
            appType: unknown;
            projectSlug: unknown;
            organizationSlug: unknown;
            role: unknown;
        }>;
        emailNotifications: boolean;
        pushNotifications: boolean;
        marketingEmails: boolean;
        suspendedAt?: string;
        suspendedUntil?: string;
        suspensionReason?: string;
        onboardingCompletedAt?: string;
        legalAcceptanceRequired: boolean;
        createdAt: string;
        updatedAt: string;
    }>;
}
/**
 * Organization Members API methods
 */
declare class OrganizationMembersResource extends BaseResource {
    /**
     * List a member's project access
     * @method GET /organizations/{organizationId}/members/{memberId}/project-memberships
     */
    listMemberProjectMemberships: ({ organizationId, memberId, page, pageSize, lite, sort, role, joinedAt, }: {
        organizationId: string;
        memberId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        role?: string;
        joinedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            projectId: unknown;
            projectName: unknown;
            projectSlug: unknown;
            membershipId: unknown;
            role: unknown;
            joinedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List a member's app access
     * @method GET /organizations/{organizationId}/members/{memberId}/app-memberships
     */
    listMemberAppMemberships: ({ organizationId, memberId, page, pageSize, lite, sort, appType, role, projectId, }: {
        organizationId: string;
        memberId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        appType?: string;
        role?: string;
        projectId?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            appId: unknown;
            appName: unknown;
            appType: unknown;
            projectId: unknown;
            projectName: unknown;
            membershipId: unknown;
            role: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get member activities
     * @method GET /organizations/{organizationId}/members/{memberId}/activities
     */
    listOrganizationMemberActivities: ({ organizationId, memberId, page, pageSize, lite, sort, search, action, resourceType, }: {
        organizationId: string;
        memberId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        action?: string;
        resourceType?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            actorId?: unknown;
            actorType: unknown;
            actorName?: unknown;
            actorEmail?: unknown;
            action: unknown;
            resourceType: unknown;
            resourceId?: unknown;
            resourceName?: unknown;
            organizationId?: unknown;
            organizationName?: unknown;
            metadata?: unknown;
            createdAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get an organization member
     * @method GET /organizations/{organizationId}/members/{memberId}
     */
    getOrganizationMember: ({ organizationId, memberId, }: {
        organizationId: string;
        memberId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        userId: string;
        organizationId: string;
        role: "owner" | "admin" | "editor" | "viewer" | null;
        title?: string;
        invitedBy?: string;
        invitedAt?: string;
        joinedAt?: string;
        createdAt: string;
        updatedAt: string;
        user?: {
            name: string;
            email: string;
            avatarUrl?: string;
            bio?: string;
            phone?: string;
            undeliverable?: boolean;
        };
    }>;
    /**
     * List organization members
     * @method GET /organizations/{organizationId}/members
     */
    listOrganizationMembers: ({ organizationId, page, pageSize, lite, sort, search, role, title, userId, invitedBy, joinedAt, invitedAt, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        role?: string;
        title?: string;
        userId?: string;
        invitedBy?: string;
        joinedAt?: string;
        invitedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            userId: unknown;
            organizationId: unknown;
            role: unknown;
            title?: unknown;
            invitedBy?: unknown;
            invitedAt?: unknown;
            joinedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            user?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Organizations API methods
 */
declare class OrganizationsResource extends BaseResource {
    /**
     * Get a service account
     * @method GET /organizations/{organizationId}/service-accounts/{accountId}
     */
    getServiceAccount: ({ organizationId, accountId, }: {
        organizationId: string;
        accountId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        name: string;
        email: string;
        description: string | null;
        organizationId: string;
        homeOrganizationId: string;
        homeOrganizationName: string;
        memberId: string;
        role: "admin" | "editor" | "viewer" | null;
        createdAt: string;
        createdBy: string | null;
    }>;
    /**
     * List an organization's service accounts, newest first
     * @method GET /organizations/{organizationId}/service-accounts
     */
    listServiceAccounts: ({ organizationId, page, pageSize, lite, sort, search, name, email, createdAt, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        email?: string;
        createdAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            name: unknown;
            email: unknown;
            description: unknown;
            organizationId: unknown;
            homeOrganizationId: unknown;
            homeOrganizationName: unknown;
            memberId: unknown;
            role: unknown;
            createdAt: unknown;
            createdBy: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get an organization
     * @method GET /organizations/{organizationId}
     */
    getOrganization: ({ organizationId }: {
        organizationId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        name: string;
        slug: string;
        description?: string;
        logoUrl?: string;
        brandColor?: string;
        website?: string;
        address?: {
            street?: string;
            city?: string;
            state?: string;
            postalCode?: string;
            country?: string;
        };
        features: Array<string>;
        isActive: boolean;
        suspendedAt?: string;
        suspensionReason?: string;
        purgeAfter?: string;
        ownerId?: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get an organization by slug
     * @method GET /organizations/by-slug/{slug}
     */
    getOrganizationBySlug: ({ slug }: {
        slug: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        name: string;
        slug: string;
        description?: string;
        logoUrl?: string;
        brandColor?: string;
        website?: string;
        address?: {
            street?: string;
            city?: string;
            state?: string;
            postalCode?: string;
            country?: string;
        };
        features: Array<string>;
        isActive: boolean;
        suspendedAt?: string;
        suspensionReason?: string;
        purgeAfter?: string;
        ownerId?: string;
        createdAt: string;
        updatedAt: string;
    }>;
}
/**
 * People API methods
 */
declare class PeopleResource extends BaseResource {
    /**
     * Approve a segment
     * @method POST /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/approve
     */
    approveSegment: ({ organizationId, projectId, segmentId, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        description: string;
        filterTree?: Record<string, unknown> | null;
        compiledAt: string | null;
        compileError: string | null;
        approvedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List a segment's members
     * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/members
     */
    listSegmentMembers: ({ organizationId, projectId, segmentId, page, pageSize, lite, sort, search, status, source, title, department, locale, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        source?: string;
        title?: string;
        department?: string;
        locale?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            firstName: unknown;
            lastName: unknown;
            email?: unknown;
            emailSubscribed: unknown;
            phone?: unknown;
            title?: unknown;
            department?: unknown;
            status: unknown;
            source?: unknown;
            properties?: unknown;
            tags: unknown;
            locale?: unknown;
            lastActivityAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            company?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Preview a segment's members
     * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/preview
     */
    getSegmentPreview: ({ organizationId, projectId, segmentId, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
    }, call?: CallOptions) => Promise<{
        total: number;
        deliverable: number;
        sample: Array<{
            id: unknown;
            firstName: unknown;
            lastName: unknown;
        }>;
    }>;
    /**
     * Erase a person — sever, scrub, retain
     * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/erasures
     */
    erasePerson: ({ organizationId, projectId, personId, }: {
        organizationId: string;
        projectId: string;
        personId: string;
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Set a custom field on a person
     * @method PUT /organizations/{organizationId}/projects/{projectId}/people/{personId}/fields
     */
    setPersonField: ({ organizationId, projectId, personId, data, }: {
        organizationId: string;
        projectId: string;
        personId: string;
        data: {
            key: string;
            value: unknown;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * List a person's timeline
     * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}/edges
     */
    listPersonTimeline: ({ organizationId, projectId, personId, page, pageSize, lite, }: {
        organizationId: string;
        projectId: string;
        personId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            at: unknown;
            actorType: unknown;
            actorId: unknown;
            objectType?: unknown;
            objectId?: unknown;
            statement: unknown;
            facts?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Tag a person
     * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
     */
    tagPerson: ({ organizationId, projectId, personId, data, }: {
        organizationId: string;
        projectId: string;
        personId: string;
        data: {
            tag: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * Remove a tag from a person
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
     */
    untagPerson: ({ organizationId, projectId, personId, data, }: {
        organizationId: string;
        projectId: string;
        personId: string;
        data: {
            tag: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * List people's property keys
     * @method GET /organizations/{organizationId}/projects/{projectId}/people/property-keys
     */
    getPersonPropertyKeys: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        keys: Array<{
            key: unknown;
            people: unknown;
            sampleValues: unknown;
            sources: unknown;
        }>;
    }>;
    /**
     * Merge two person property keys
     * @method POST /organizations/{organizationId}/projects/{projectId}/people/property-keys
     */
    mergePersonPropertyKeys: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            fromKey: string;
            toKey: string;
        };
    }, call?: CallOptions) => Promise<{
        peopleMoved: number;
    }>;
    /**
     * Get a segment
     * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
     */
    getSegment: ({ organizationId, projectId, segmentId, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        description: string;
        filterTree?: Record<string, unknown> | null;
        compiledAt: string | null;
        compileError: string | null;
        approvedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Update a segment
     * @method PUT /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
     */
    updateSegment: ({ organizationId, projectId, segmentId, data, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
        data: {
            name?: string;
            description?: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        description: string;
        filterTree?: Record<string, unknown> | null;
        compiledAt: string | null;
        compileError: string | null;
        approvedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Delete a segment definition
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
     */
    deleteSegment: ({ organizationId, projectId, segmentId, }: {
        organizationId: string;
        projectId: string;
        segmentId: string;
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get a person
     * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}
     */
    getPerson: ({ organizationId, projectId, personId, }: {
        organizationId: string;
        projectId: string;
        personId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * Update person
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/people/{personId}
     */
    updatePerson: ({ organizationId, projectId, personId, data, }: {
        organizationId: string;
        projectId: string;
        personId: string;
        data: {
            firstName?: string;
            lastName?: string;
            email?: string;
            phone?: string;
            title?: string;
            department?: string;
            companyId?: string;
            status?: "active" | "inactive" | "archived";
            source?: "referral" | "website" | "cold_call" | "event" | "other";
            properties?: Record<string, unknown>;
            tags?: Array<string>;
            locale?: string | null;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * Resolve a person by email address
     * @method GET /organizations/{organizationId}/projects/{projectId}/people/by-email
     */
    getPersonByEmail: ({ organizationId, projectId, email, }: {
        organizationId: string;
        projectId: string;
        email: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        firstName: string | null;
        lastName: string | null;
        email?: string | null;
        emailSubscribed: boolean;
        phone?: string | null;
        title?: string | null;
        department?: string | null;
        status: string;
        source?: string | null;
        properties?: Record<string, unknown>;
        tags: Array<string>;
        locale?: string | null;
        lastActivityAt?: string | null;
        createdAt: string;
        updatedAt: string;
        company?: {
            id: string;
            name: string;
        } | null;
    }>;
    /**
     * Attach an email address to an anonymous visitor
     * @method POST /organizations/{organizationId}/projects/{projectId}/people/identify
     */
    identify: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            email: string;
            visitorId?: string;
            traits?: {
                firstName?: string;
                lastName?: string;
                phone?: string;
                locale?: string;
            };
        };
    }, call?: CallOptions) => Promise<{
        outcome: "identified" | "suppressed";
        personId?: string;
        personCreated?: boolean;
        visitorLinked?: boolean;
        visitorReason?: "foreign" | "severed" | "suppressed";
    }>;
    /**
     * Import people from a file
     * @method POST /organizations/{organizationId}/projects/{projectId}/people/imports
     */
    importPeople: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            fileName: string;
            content: string;
            encoding?: "text" | "base64";
            consented: boolean;
            dryRun?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        id: string | null;
        dryRun: boolean;
        consented: boolean;
        files: Array<{
            fileName: unknown;
            kind: unknown;
            rows: unknown;
            added: unknown;
            updated: unknown;
            unchanged: unknown;
            subscribed: unknown;
            subscriptionKept: unknown;
            skipped: unknown;
        }>;
    }>;
    /**
     * The deletion ledger, newest first
     * @method GET /organizations/{organizationId}/projects/{projectId}/erasures
     */
    listErasures: ({ organizationId, projectId, page, pageSize, lite, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            personId: unknown;
            requestedBy?: unknown;
            source: unknown;
            status: unknown;
            steps?: unknown;
            error?: unknown;
            createdAt: unknown;
            finishedAt?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List segments
     * @method GET /organizations/{organizationId}/projects/{projectId}/segments
     */
    listSegments: ({ organizationId, projectId, page, pageSize, lite, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            description: unknown;
            filterTree?: unknown;
            compiledAt: unknown;
            compileError: unknown;
            approvedAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a segment
     * @method POST /organizations/{organizationId}/projects/{projectId}/segments
     */
    createSegment: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            name: string;
            description: string;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * List people
     * @method GET /organizations/{organizationId}/projects/{projectId}/people
     */
    listPeople: ({ organizationId, projectId, page, pageSize, lite, sort, search, status, source, title, department, locale, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        source?: string;
        title?: string;
        department?: string;
        locale?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            firstName: unknown;
            lastName: unknown;
            email?: unknown;
            emailSubscribed: unknown;
            phone?: unknown;
            title?: unknown;
            department?: unknown;
            status: unknown;
            source?: unknown;
            properties?: unknown;
            tags: unknown;
            locale?: unknown;
            lastActivityAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            company?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create person
     * @method POST /organizations/{organizationId}/projects/{projectId}/people
     */
    createPerson: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            firstName: string;
            lastName: string;
            email?: string;
            phone?: string;
            title?: string;
            department?: string;
            companyId?: string;
            status?: "active" | "inactive" | "archived";
            source?: "referral" | "website" | "cold_call" | "event" | "other";
            properties?: Record<string, unknown>;
            tags?: Array<string>;
            locale?: string | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Record something a visitor did
     * @method POST /organizations/{organizationId}/projects/{projectId}/edges
     */
    track: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            visitorId: string;
            statement: string;
            object?: {
                type: string;
                id: string;
            };
            facts?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
}
/**
 * Plans API methods
 */
declare class PlansResource extends BaseResource {
    /**
     * Unarchive a plan
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/unarchive
     */
    unarchivePlan: ({ organizationId, projectId, planId, }: {
        organizationId: string;
        projectId: string;
        planId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        ideaId: string;
        contentType?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        targetContentType?: string;
        targetContentId?: string;
        status: unknown;
        stream?: unknown;
        discovery?: unknown;
        plan?: unknown;
        design?: unknown;
        audit?: unknown;
        retryHistory?: unknown;
        draftPrompt?: string;
        artifactPlan?: unknown;
        rejectionReason?: string;
        errorMessage?: string;
        metadata?: unknown;
        startedAt?: string;
        completedAt?: string;
        reviewedBy?: string;
        reviewedAt?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        ideaName?: string | null;
        ideaDescription?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Approve a plan
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/approve
     */
    approvePlan: ({ organizationId, projectId, planId, }: {
        organizationId: string;
        projectId: string;
        planId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        ideaId: string;
        contentType?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        targetContentType?: string;
        targetContentId?: string;
        status: unknown;
        stream?: unknown;
        discovery?: unknown;
        plan?: unknown;
        design?: unknown;
        audit?: unknown;
        retryHistory?: unknown;
        draftPrompt?: string;
        artifactPlan?: unknown;
        rejectionReason?: string;
        errorMessage?: string;
        metadata?: unknown;
        startedAt?: string;
        completedAt?: string;
        reviewedBy?: string;
        reviewedAt?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        ideaName?: string | null;
        ideaDescription?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Archive a plan
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/archive
     */
    archivePlan: ({ organizationId, projectId, planId, }: {
        organizationId: string;
        projectId: string;
        planId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        ideaId: string;
        contentType?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        targetContentType?: string;
        targetContentId?: string;
        status: unknown;
        stream?: unknown;
        discovery?: unknown;
        plan?: unknown;
        design?: unknown;
        audit?: unknown;
        retryHistory?: unknown;
        draftPrompt?: string;
        artifactPlan?: unknown;
        rejectionReason?: string;
        errorMessage?: string;
        metadata?: unknown;
        startedAt?: string;
        completedAt?: string;
        reviewedBy?: string;
        reviewedAt?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        ideaName?: string | null;
        ideaDescription?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Reject a plan
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/reject
     */
    rejectPlan: ({ organizationId, projectId, planId, data, }: {
        organizationId: string;
        projectId: string;
        planId: string;
        data: {
            reason?: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        ideaId: string;
        contentType?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        targetContentType?: string;
        targetContentId?: string;
        status: unknown;
        stream?: unknown;
        discovery?: unknown;
        plan?: unknown;
        design?: unknown;
        audit?: unknown;
        retryHistory?: unknown;
        draftPrompt?: string;
        artifactPlan?: unknown;
        rejectionReason?: string;
        errorMessage?: string;
        metadata?: unknown;
        startedAt?: string;
        completedAt?: string;
        reviewedBy?: string;
        reviewedAt?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        ideaName?: string | null;
        ideaDescription?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get a plan and its paper trail
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}
     */
    getPlan: ({ organizationId, projectId, planId, }: {
        organizationId: string;
        projectId: string;
        planId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        projectId: string;
        appId?: string;
        ideaId: string;
        contentType?: string;
        operationKey?: "create" | "edit" | "delete" | "journey";
        targetContentType?: string;
        targetContentId?: string;
        status: unknown;
        stream?: unknown;
        discovery?: unknown;
        plan?: unknown;
        design?: unknown;
        audit?: unknown;
        retryHistory?: unknown;
        draftPrompt?: string;
        artifactPlan?: unknown;
        rejectionReason?: string;
        errorMessage?: string;
        metadata?: unknown;
        startedAt?: string;
        completedAt?: string;
        reviewedBy?: string;
        reviewedAt?: string;
        heldAt?: string;
        archivedAt?: string | null;
        draftStatus?: string | null;
        ideaName?: string | null;
        ideaDescription?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List Mind plans for a project
     * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans
     */
    listPlans: ({ organizationId, projectId, page, pageSize, lite, sort, status, contentType, targetContentType, ideaId, createdAt, updatedAt, startedAt, completedAt, includeArchived, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        status?: string;
        contentType?: string;
        targetContentType?: string;
        ideaId?: string;
        createdAt?: string;
        updatedAt?: string;
        startedAt?: string;
        completedAt?: string;
        includeArchived?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            projectId: unknown;
            appId?: unknown;
            ideaId: unknown;
            contentType?: unknown;
            operationKey?: unknown;
            targetContentType?: unknown;
            targetContentId?: unknown;
            status: unknown;
            stream?: unknown;
            discovery?: unknown;
            plan?: unknown;
            design?: unknown;
            audit?: unknown;
            retryHistory?: unknown;
            draftPrompt?: unknown;
            artifactPlan?: unknown;
            rejectionReason?: unknown;
            errorMessage?: unknown;
            metadata?: unknown;
            startedAt?: unknown;
            completedAt?: unknown;
            reviewedBy?: unknown;
            reviewedAt?: unknown;
            heldAt?: unknown;
            archivedAt?: unknown;
            draftStatus?: unknown;
            ideaName?: unknown;
            ideaDescription?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Apps API methods
 */
declare class ProjectAppsResource extends BaseResource {
    /**
     * Get a project app by slug
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/by-slug/{appSlug}
     */
    getProjectAppBySlug: ({ organizationId, projectId, appSlug, }: {
        organizationId: string;
        projectId: string;
        appSlug: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        appType: unknown;
        name: string;
        slug: string;
        description?: string;
        brandingId: string | null;
        robotsTxt: string | null;
        isActive: boolean;
        settings?: Record<string, unknown>;
        primaryDomain: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get an app's settings
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
     */
    getAppSettings: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        appId: string;
        appType: string;
        summary: string;
        schema: Record<string, unknown>;
        settings: Record<string, unknown>;
    }>;
    /**
     * Update an app's settings
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
     */
    updateAppSettings: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            settings: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<{
        appId: string;
        appType: string;
        summary: string;
        schema: Record<string, unknown>;
        settings: Record<string, unknown>;
    }>;
    /**
     * Get a project app by ID
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}
     */
    getProjectApp: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        appType: unknown;
        name: string;
        slug: string;
        description?: string;
        brandingId: string | null;
        robotsTxt: string | null;
        isActive: boolean;
        settings?: Record<string, unknown>;
        primaryDomain: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List soft-deleted apps in a project's trash, restorable or permanently deletable
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/trash
     */
    listDeletedProjectApps: ({ organizationId, projectId, page, pageSize, lite, sort, search, name, slug, appType, isActive, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        slug?: string;
        appType?: string;
        isActive?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            appType: unknown;
            name: unknown;
            slug: unknown;
            description?: unknown;
            brandingId: unknown;
            robotsTxt: unknown;
            isActive: unknown;
            settings?: unknown;
            primaryDomain: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List a project's apps
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps
     */
    listProjectApps: ({ organizationId, projectId, page, pageSize, lite, sort, search, name, slug, appType, isActive, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        slug?: string;
        appType?: string;
        isActive?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            appType: unknown;
            name: unknown;
            slug: unknown;
            description?: unknown;
            brandingId: unknown;
            robotsTxt: unknown;
            isActive: unknown;
            settings?: unknown;
            primaryDomain: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Branding API methods
 */
declare class ProjectBrandingResource extends BaseResource {
    /**
     * Get a branding profile
     * @method GET /organizations/{organizationId}/projects/{projectId}/brandings/{brandingId}
     */
    getProjectBranding: ({ organizationId, projectId, brandingId, }: {
        organizationId: string;
        projectId: string;
        brandingId: string;
    }, call?: CallOptions) => Promise<{
        theme?: {
            light?: {
                border: unknown;
                "color-accent": unknown;
                "color-accent-content": unknown;
                "color-base-100": unknown;
                "color-base-200": unknown;
                "color-base-300": unknown;
                "color-base-content": unknown;
                "color-error": unknown;
                "color-error-content": unknown;
                "color-info": unknown;
                "color-info-content": unknown;
                "color-neutral": unknown;
                "color-neutral-content": unknown;
                "color-primary": unknown;
                "color-primary-content": unknown;
                "color-scheme": unknown;
                "color-secondary": unknown;
                "color-secondary-content": unknown;
                "color-success": unknown;
                "color-success-content": unknown;
                "color-warning": unknown;
                "color-warning-content": unknown;
                depth: unknown;
                noise: unknown;
                "radius-box": unknown;
                "radius-field": unknown;
                "radius-selector": unknown;
                "size-field": unknown;
                "size-selector": unknown;
            };
            dark?: {
                border: unknown;
                "color-accent": unknown;
                "color-accent-content": unknown;
                "color-base-100": unknown;
                "color-base-200": unknown;
                "color-base-300": unknown;
                "color-base-content": unknown;
                "color-error": unknown;
                "color-error-content": unknown;
                "color-info": unknown;
                "color-info-content": unknown;
                "color-neutral": unknown;
                "color-neutral-content": unknown;
                "color-primary": unknown;
                "color-primary-content": unknown;
                "color-scheme": unknown;
                "color-secondary": unknown;
                "color-secondary-content": unknown;
                "color-success": unknown;
                "color-success-content": unknown;
                "color-warning": unknown;
                "color-warning-content": unknown;
                depth: unknown;
                noise: unknown;
                "radius-box": unknown;
                "radius-field": unknown;
                "radius-selector": unknown;
                "size-field": unknown;
                "size-selector": unknown;
            };
        };
        id: string;
        projectId: string;
        name: string;
        logoUrl?: string;
        logoDarkUrl?: string;
        faviconUrl?: string;
        fontBody?: string;
        fontHeading?: string;
        borderRadius?: number;
        shadowIntensity?: "none" | "subtle" | "medium" | "strong";
        fontScale?: number;
        headingWeight?: number;
        bodyWeight?: number;
        lineHeight?: "tight" | "normal" | "relaxed";
        letterSpacing?: "tight" | "normal" | "wide";
        spacingScale?: number;
        buttonStyle?: "squared" | "rounded" | "pill";
        inputStyle?: "outlined" | "filled" | "standard";
        cardStyle?: "flat" | "elevated" | "outlined";
        contentWidth?: number | null;
        wideWidth?: number | null;
        headingSizes?: {
            h1?: number;
            h2?: number;
            h3?: number;
            h4?: number;
            h5?: number;
            h6?: number;
        } | null;
        fontMono?: string | null;
        gradient?: {
            from: unknown;
            to: unknown;
            angle: number;
        } | null;
        logoAlt?: string | null;
        shareCardTemplateUrl?: string | null;
        resolved?: {
            contentWidth?: {
                value: unknown;
                derived: unknown;
            };
            wideWidth?: {
                value: unknown;
                derived: unknown;
            };
            headings?: {
                h1?: unknown;
                h2?: unknown;
                h3?: unknown;
                h4?: unknown;
                h5?: unknown;
                h6?: unknown;
            };
            fontScale?: {
                value: unknown;
                derived: unknown;
            };
            headingWeight?: {
                value: unknown;
                derived: unknown;
            };
            bodyWeight?: {
                value: unknown;
                derived: unknown;
            };
            lineHeight?: {
                value: unknown;
                derived: unknown;
            };
            letterSpacing?: {
                value: unknown;
                derived: unknown;
            };
            fontMono?: {
                value: unknown;
                derived: unknown;
            };
            gradient?: {
                value?: unknown;
                derived: unknown;
            };
            shadowIntensity?: {
                value: unknown;
                derived: unknown;
            };
            spacingScale?: {
                value: unknown;
                derived: unknown;
            };
            buttonStyle?: {
                value: unknown;
                derived: unknown;
            };
            inputStyle?: {
                value: unknown;
                derived: unknown;
            };
            cardStyle?: {
                value: unknown;
                derived: unknown;
            };
            logoAlt?: {
                value: unknown;
                derived: unknown;
            };
            codeTheme?: {
                light: unknown;
                dark: unknown;
                derived: unknown;
            };
            shareImage?: {
                from: unknown;
                derived: unknown;
            };
        };
        createdBy?: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List branding profiles
     * @method GET /organizations/{organizationId}/projects/{projectId}/brandings
     */
    listProjectBrandings: ({ organizationId, projectId, page, pageSize, lite, sort, search, name, createdBy, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdBy?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            theme?: unknown;
            id: unknown;
            projectId: unknown;
            name: unknown;
            logoUrl?: unknown;
            logoDarkUrl?: unknown;
            faviconUrl?: unknown;
            fontBody?: unknown;
            fontHeading?: unknown;
            borderRadius?: unknown;
            shadowIntensity?: unknown;
            fontScale?: unknown;
            headingWeight?: unknown;
            bodyWeight?: unknown;
            lineHeight?: unknown;
            letterSpacing?: unknown;
            spacingScale?: unknown;
            buttonStyle?: unknown;
            inputStyle?: unknown;
            cardStyle?: unknown;
            contentWidth?: unknown;
            wideWidth?: unknown;
            headingSizes?: unknown;
            fontMono?: unknown;
            gradient?: unknown;
            logoAlt?: unknown;
            shareCardTemplateUrl?: unknown;
            resolved?: unknown;
            createdBy?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Domains API methods
 */
declare class ProjectDomainsResource extends BaseResource {
    /**
     * Get a domain's DNS records, checked
     * @method GET /organizations/{organizationId}/projects/{projectId}/domains/{domainId}/verification
     */
    getDomainVerificationInstructions: ({ organizationId, projectId, domainId, }: {
        organizationId: string;
        projectId: string;
        domainId: string;
    }, call?: CallOptions) => Promise<{
        hostname: string;
        verificationStatus: unknown;
        verificationError: string | null;
        goesOfflineAt: string | null;
        follows: string | null;
        dnsHost: {
            key: string;
            name: string;
        } | null;
        records: Array<{
            hostname: unknown;
            type: unknown;
            name: unknown;
            value: unknown;
            state: unknown;
            found: unknown;
        }>;
        blockers: Array<{
            kind: unknown;
            name: unknown;
            found: unknown;
        }>;
        oneClick: {
            provider: string;
            url: string;
            width: number;
            height: number;
        } | null;
    }>;
    /**
     * List project domains
     * @method GET /organizations/{organizationId}/projects/{projectId}/domains
     */
    listProjectDomains: ({ organizationId, projectId, page, pageSize, lite, sort, search, appId, appType, hostname, isGenerated, isPrimary, isVerified, verificationStatus, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        appId?: string;
        appType?: string;
        hostname?: string;
        isGenerated?: string;
        isPrimary?: string;
        isVerified?: string;
        verificationStatus?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            appId: unknown;
            appType: unknown;
            appName: unknown;
            appSlug: unknown;
            hostname: unknown;
            isGenerated: unknown;
            isPrimary: unknown;
            isVerified: unknown;
            verificationStatus: unknown;
            verificationError: unknown;
            goesOfflineAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            isHome: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Files API methods
 */
declare class ProjectFilesResource extends BaseResource {
    /**
     * Fix a conflict's files to one answer
     * @method POST /organizations/{organizationId}/projects/{projectId}/files/conflicts/{conflictId}/fix
     */
    fixFileConflict: ({ organizationId, projectId, conflictId, data, }: {
        organizationId: string;
        projectId: string;
        conflictId: string;
        data: {
            claimId: string;
        };
    }, call?: CallOptions) => Promise<{
        files: Array<{
            fileId: unknown;
            filename: unknown;
            editable: unknown;
        }>;
        drafts: Array<{
            draftId: unknown;
            contentType: unknown;
            name: unknown;
        }>;
        unchangedPages: Array<{
            contentType: unknown;
            contentId: unknown;
            name: unknown;
        }>;
    }>;
    /**
     * Restore an item from the file trash
     * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}/restore
     */
    restoreFileTrashItem: ({ organizationId, projectId, itemId, }: {
        organizationId: string;
        projectId: string;
        itemId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
    }>;
    /**
     * List places where a file is referenced
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/references
     */
    listFileReferences: ({ organizationId, projectId, fileId, page, pageSize, lite, sort, search, type, id, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        type?: string;
        id?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            type: unknown;
            id: unknown;
            name: unknown;
            projectId: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Replace a file's content
     * @method PUT /organizations/{organizationId}/projects/{projectId}/files/{fileId}/content
     */
    replaceFileContent: ({ organizationId, projectId, fileId, data, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
        data: {
            content?: string;
            base64Content?: string;
            description?: string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        filename: string;
        originalFilename: string;
        mimeType: string;
        sizeBytes: number;
        url: string;
        previewUrl?: string;
        downloadUrl?: string;
        isPublic: boolean;
        grounding: "fact" | "context";
        width?: number;
        height?: number;
        variants?: {
            thumbnail?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            small?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            medium?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            large?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
        };
        altText?: string;
        caption?: string;
        title?: string;
        uploadedAt: string;
        uploadedBy: string | null;
        updatedAt: string;
        compressionStatus?: "pending" | "processing" | "complete" | "failed" | null;
        referenceCount?: number;
    }>;
    /**
     * Save files from urls
     * @method POST /organizations/{organizationId}/projects/{projectId}/files/save-from-urls
     */
    saveFilesFromUrls: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            items: Array<{
                url: unknown;
                name?: unknown;
                isPublic?: unknown;
                transform?: unknown;
                dedupe?: unknown;
            }>;
        };
    }, call?: CallOptions) => Promise<{
        results: Array<{
            ok: unknown;
            file?: unknown;
            error?: unknown;
        }>;
    }>;
    /**
     * Permanently delete a file trash item
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}
     */
    permanentDeleteFileTrashItem: ({ organizationId, projectId, itemId, }: {
        organizationId: string;
        projectId: string;
        itemId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Read a file's content inline
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/open
     */
    openFile: ({ organizationId, projectId, fileId, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        filename: string;
        mimeType: string;
        sizeBytes: number;
        content?: string;
        base64Content?: string;
    }>;
    /**
     * Empty the file trash
     * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/empty
     */
    emptyFileTrash: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            olderThanDays?: number;
        };
    }, call?: CallOptions) => Promise<{
        success: boolean;
        deletedFiles: number;
    }>;
    /**
     * List where the documents disagree
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/conflicts
     */
    listFileConflicts: ({ organizationId, projectId, page, pageSize, lite, sort, search, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            fact: unknown;
            explanation: unknown;
            foundAt: unknown;
            claims?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get a file's metadata
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}
     */
    getFile: ({ organizationId, projectId, fileId, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        filename: string;
        originalFilename: string;
        mimeType: string;
        sizeBytes: number;
        url: string;
        previewUrl?: string;
        downloadUrl?: string;
        isPublic: boolean;
        grounding: "fact" | "context";
        width?: number;
        height?: number;
        variants?: {
            thumbnail?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            small?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            medium?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            large?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
        };
        altText?: string;
        caption?: string;
        title?: string;
        uploadedAt: string;
        uploadedBy: string | null;
        updatedAt: string;
        compressionStatus?: "pending" | "processing" | "complete" | "failed" | null;
        referenceCount?: number;
    }>;
    /**
     * Delete a file
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/{fileId}
     */
    deleteFile: ({ organizationId, projectId, fileId, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a file's metadata or privacy
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/files/{fileId}
     */
    updateFile: ({ organizationId, projectId, fileId, data, }: {
        organizationId: string;
        projectId: string;
        fileId: string;
        data: {
            altText?: string;
            caption?: string;
            title?: string;
            isPublic?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        filename: string;
        originalFilename: string;
        mimeType: string;
        sizeBytes: number;
        url: string;
        previewUrl?: string;
        downloadUrl?: string;
        isPublic: boolean;
        grounding: "fact" | "context";
        width?: number;
        height?: number;
        variants?: {
            thumbnail?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            small?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            medium?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            large?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
        };
        altText?: string;
        caption?: string;
        title?: string;
        uploadedAt: string;
        uploadedBy: string | null;
        updatedAt: string;
        compressionStatus?: "pending" | "processing" | "complete" | "failed" | null;
        referenceCount?: number;
    }>;
    /**
     * Search files by meaning
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/search
     */
    searchFiles: ({ organizationId, projectId, page, pageSize, lite, sort, search, mimeType, similarity, filename, query, limit, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        mimeType?: string;
        similarity?: string;
        filename?: string;
        query: string;
        limit?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            fileId: unknown;
            filename: unknown;
            originalFilename: unknown;
            mimeType: unknown;
            url: unknown;
            similarity: unknown;
            matchingContent: unknown;
            outOfDate?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List the file trash
     * @method GET /organizations/{organizationId}/projects/{projectId}/files/trash
     */
    listFileTrash: ({ organizationId, projectId, page, pageSize, lite, sort, search, mimeType, deletedBy, deletedAt, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        mimeType?: string;
        deletedBy?: string;
        deletedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            name: unknown;
            deletedAt: unknown;
            deletedBy: unknown;
            mimeType?: unknown;
            sizeBytes?: unknown;
            url?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Save a file from text or image content
     * @method POST /organizations/{organizationId}/projects/{projectId}/files/save
     */
    saveFile: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            content?: string;
            base64Content?: string;
            filename: string;
            mimeType?: string;
            title?: string;
            description?: string;
            isPublic?: boolean;
            sourceUrl?: string;
            savedBy?: "person" | "platform";
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        filename: string;
        originalFilename: string;
        mimeType: string;
        sizeBytes: number;
        url: string;
        previewUrl?: string;
        downloadUrl?: string;
        isPublic: boolean;
        grounding: "fact" | "context";
        width?: number;
        height?: number;
        variants?: {
            thumbnail?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            small?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            medium?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
            large?: {
                url: unknown;
                width: unknown;
                height: unknown;
                sizeBytes: unknown;
            };
        };
        altText?: string;
        caption?: string;
        title?: string;
        uploadedAt: string;
        uploadedBy: string | null;
        updatedAt: string;
        compressionStatus?: "pending" | "processing" | "complete" | "failed" | null;
        referenceCount?: number;
    }>;
    /**
     * List a project's files
     * @method GET /organizations/{organizationId}/projects/{projectId}/files
     */
    listFiles: ({ organizationId, projectId, page, pageSize, lite, sort, search, isPublic, mimeType, inUse, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        isPublic?: string;
        mimeType?: string;
        inUse?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            filename: unknown;
            originalFilename: unknown;
            mimeType: unknown;
            sizeBytes: unknown;
            url: unknown;
            previewUrl?: unknown;
            downloadUrl?: unknown;
            isPublic: unknown;
            grounding: unknown;
            width?: unknown;
            height?: unknown;
            variants?: unknown;
            altText?: unknown;
            caption?: unknown;
            title?: unknown;
            uploadedAt: unknown;
            uploadedBy: unknown;
            updatedAt: unknown;
            compressionStatus?: unknown;
            referenceCount?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Foundation API methods
 */
declare class ProjectFoundationResource extends BaseResource {
    /**
     * Remove a document from a foundation tenet
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/foundation/{item}/{fileId}
     */
    unlinkProjectFoundation: ({ organizationId, projectId, item, fileId, }: {
        organizationId: string;
        projectId: string;
        item: string;
        fileId: string;
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * List a document under a foundation tenet
     * @method PUT /organizations/{organizationId}/projects/{projectId}/foundation/{item}
     */
    linkProjectFoundation: ({ organizationId, projectId, item, data, }: {
        organizationId: string;
        projectId: string;
        item: string;
        data: {
            fileId: string;
            keep?: boolean;
        };
    }, call?: CallOptions) => Promise<{
        item: unknown;
        question: string;
        documents: Array<{
            id: unknown;
            name: unknown;
            mimeType: unknown;
            sizeBytes: unknown;
            listedAt: unknown;
            text: unknown;
            savedBy: unknown;
        }>;
    }>;
    /**
     * Read a project's foundation
     * @method GET /organizations/{organizationId}/projects/{projectId}/foundation
     */
    getProjectFoundation: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        items: Array<{
            item: unknown;
            question: unknown;
            documents: unknown;
        }>;
        unwritten: Array<unknown>;
    }>;
}
/**
 * Project Legal Documents API methods
 */
declare class ProjectLegalDocumentsResource extends BaseResource {
    /**
     * Publish a draft project legal document
     * @method POST /organizations/{organizationId}/projects/{projectId}/legal/{documentId}/publish
     */
    publishProjectLegalDocument: ({ organizationId, projectId, documentId, }: {
        organizationId: string;
        projectId: string;
        documentId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        type: unknown;
        version: number;
        content?: Record<string, unknown>;
        status: "draft" | "published";
        publishedAt?: string;
        publishedBy?: string;
        createdBy?: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get a project legal document by ID
     * @method GET /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
     */
    getProjectLegalDocument: ({ organizationId, projectId, documentId, }: {
        organizationId: string;
        projectId: string;
        documentId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        type: unknown;
        version: number;
        content?: Record<string, unknown>;
        status: "draft" | "published";
        publishedAt?: string;
        publishedBy?: string;
        createdBy?: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Update a draft project legal document
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
     */
    updateProjectLegalDocument: ({ organizationId, projectId, documentId, data, }: {
        organizationId: string;
        projectId: string;
        documentId: string;
        data: {
            content?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        type: unknown;
        version: number;
        content?: Record<string, unknown>;
        status: "draft" | "published";
        publishedAt?: string;
        publishedBy?: string;
        createdBy?: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List project legal documents
     * @method GET /organizations/{organizationId}/projects/{projectId}/legal
     */
    listProjectLegalDocuments: ({ organizationId, projectId, page, pageSize, lite, sort, type, status, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        type?: string;
        status?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            type: unknown;
            version: unknown;
            content?: unknown;
            status: unknown;
            publishedAt?: unknown;
            publishedBy?: unknown;
            createdBy?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a new draft project legal document
     * @method POST /organizations/{organizationId}/projects/{projectId}/legal
     */
    createProjectLegalDocument: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            type: unknown;
            content?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
}
/**
 * Project Members API methods
 */
declare class ProjectMembersResource extends BaseResource {
    /**
     * Get a project member by ID
     * @method GET /organizations/{organizationId}/projects/{projectId}/members/{memberId}
     */
    getProjectMember: ({ organizationId, projectId, memberId, }: {
        organizationId: string;
        projectId: string;
        memberId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        userId: string;
        role: "owner" | "admin" | "editor" | "generation-agent" | "viewer";
        title?: string;
        invitedBy?: string;
        joinedAt?: string;
        createdAt: string;
        updatedAt: string;
        user?: {
            name: string;
            email: string;
            avatarUrl?: string;
        };
    }>;
    /**
     * List project members
     * @method GET /organizations/{organizationId}/projects/{projectId}/members
     */
    listProjectMembers: ({ organizationId, projectId, page, pageSize, lite, sort, search, role, title, userId, joinedAt, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        role?: string;
        title?: string;
        userId?: string;
        joinedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            userId: unknown;
            role: unknown;
            title?: unknown;
            invitedBy?: unknown;
            joinedAt?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            user?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Redirects API methods
 */
declare class ProjectRedirectsResource extends BaseResource {
    /**
     * Get a project redirect
     * @method GET /organizations/{organizationId}/projects/{projectId}/redirects/{redirectId}
     */
    getProjectRedirect: ({ organizationId, projectId, redirectId, }: {
        organizationId: string;
        projectId: string;
        redirectId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        fromPath: string;
        toPath: string;
        status: number;
        source: "auto" | "manual";
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List project redirects
     * @method GET /organizations/{organizationId}/projects/{projectId}/redirects
     */
    listProjectRedirects: ({ organizationId, projectId, page, pageSize, lite, sort, search, source, status, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        source?: string;
        status?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            fromPath: unknown;
            toPath: unknown;
            status: unknown;
            source: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Trash API methods
 */
declare class ProjectTrashResource extends BaseResource {
    /**
     * Restore a trash batch
     * @method POST /organizations/{organizationId}/projects/{projectId}/trash/batches/{batchId}/restore
     */
    restoreProjectTrashBatch: ({ organizationId, projectId, batchId, }: {
        organizationId: string;
        projectId: string;
        batchId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        restoredCount: number;
        restored: Array<{
            trashId: unknown;
            entityType: unknown;
            entityId: unknown;
            appId: unknown;
        }>;
    }>;
    /**
     * Restore a project trash item
     * @method POST /organizations/{organizationId}/projects/{projectId}/trash/{trashId}/restore
     */
    restoreProjectTrashItem: ({ organizationId, projectId, trashId, }: {
        organizationId: string;
        projectId: string;
        trashId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        entityType: string;
        entityId: string;
        appId: string | null;
    }>;
    /**
     * Get a project trash item
     * @method GET /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
     */
    getProjectTrashItem: ({ organizationId, projectId, trashId, }: {
        organizationId: string;
        projectId: string;
        trashId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        entityType: string;
        entityId: string;
        appId: string | null;
        name: string;
        thumbnailUrl: string | null;
        fileSize: number | null;
        mimeType: string | null;
        deletedAt: string;
        deletedBy: string | null;
        deletedByName: string | null;
        expiresAt: string | null;
        trashBatchId: string | null;
    }>;
    /**
     * Permanently delete a project trash item
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
     */
    permanentDeleteProjectTrashItem: ({ organizationId, projectId, trashId, }: {
        organizationId: string;
        projectId: string;
        trashId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List the project trash
     * @method GET /organizations/{organizationId}/projects/{projectId}/trash
     */
    listProjectTrash: ({ organizationId, projectId, page, pageSize, lite, sort, search, entityType, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        entityType?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            entityType: unknown;
            entityId: unknown;
            appId: unknown;
            name: unknown;
            thumbnailUrl: unknown;
            fileSize: unknown;
            mimeType: unknown;
            deletedAt: unknown;
            deletedBy: unknown;
            deletedByName: unknown;
            expiresAt: unknown;
            trashBatchId: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Empty the project trash
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash
     */
    emptyProjectTrash: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        deletedCount: number;
    }>;
}
/**
 * Project Vars API methods
 */
declare class ProjectVarsResource extends BaseResource {
    /**
     * Read a variable
     * @method GET /organizations/{organizationId}/projects/{projectId}/vars/{varId}
     */
    getProjectVar: ({ organizationId, projectId, varId, }: {
        organizationId: string;
        projectId: string;
        varId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        value: string;
        type: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Change a variable
     * @method PUT /organizations/{organizationId}/projects/{projectId}/vars/{varId}
     */
    updateProjectVar: ({ organizationId, projectId, varId, data, }: {
        organizationId: string;
        projectId: string;
        varId: string;
        data: {
            value: string;
            type?: unknown;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        value: string;
        type: unknown;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Remove a variable
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/vars/{varId}
     */
    deleteProjectVar: ({ organizationId, projectId, varId, }: {
        organizationId: string;
        projectId: string;
        varId: string;
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * List a project's variables
     * @method GET /organizations/{organizationId}/projects/{projectId}/vars
     */
    listProjectVars: ({ organizationId, projectId, page, pageSize, lite, sort, search, name, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            value: unknown;
            type: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Define a variable
     * @method POST /organizations/{organizationId}/projects/{projectId}/vars
     */
    createProjectVar: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            name: string;
            value: string;
            type?: unknown;
        };
    }, call?: CallOptions) => Promise<unknown>;
}
/**
 * Project Well-Known Files API methods
 */
declare class ProjectWellKnownFilesResource extends BaseResource {
    /**
     * Get a project well-known file
     * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files/{wellKnownFileId}
     */
    getProjectWellKnownFile: ({ organizationId, projectId, wellKnownFileId, }: {
        organizationId: string;
        projectId: string;
        wellKnownFileId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        content: string;
        contentType: string;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List project well-known files
     * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files
     */
    listProjectWellKnownFiles: ({ organizationId, projectId, page, pageSize, lite, sort, search, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content: unknown;
            contentType: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Project Workflows API methods
 */
declare class ProjectWorkflowsResource extends BaseResource {
    /**
     * Get a workflow run
     * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
     */
    getWorkflowRun: ({ organizationId, projectId, runId, }: {
        organizationId: string;
        projectId: string;
        runId: string;
    }, call?: CallOptions) => Promise<{
        data: {
            run: {
                id: unknown;
                type: unknown;
                status: unknown;
                organizationId: unknown;
                projectId: unknown;
                userId: unknown;
                title: unknown;
                input?: unknown;
                result?: unknown;
                error: unknown;
                tasksTotal: unknown;
                tasksCompleted: unknown;
                tasksFailed: unknown;
                startedAt: unknown;
                completedAt: unknown;
                dismissedAt: unknown;
                createdAt: unknown;
                updatedAt: unknown;
                progress?: unknown;
            };
            tasks: Array<unknown>;
            steps: Array<unknown>;
            failures: Array<unknown>;
        };
    }>;
    /**
     * Dismiss a workflow run
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
     */
    dismissWorkflowRun: ({ organizationId, projectId, runId, }: {
        organizationId: string;
        projectId: string;
        runId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
    }>;
    /**
     * List workflow runs
     * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs
     */
    listWorkflowRuns: ({ organizationId, projectId, page, pageSize, lite, sort, search, status, type, createdAt, startedAt, completedAt, includeDismissed, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        type?: string;
        createdAt?: string;
        startedAt?: string;
        completedAt?: string;
        includeDismissed?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            type: unknown;
            status: unknown;
            organizationId: unknown;
            projectId: unknown;
            userId: unknown;
            title: unknown;
            input?: unknown;
            result?: unknown;
            error: unknown;
            tasksTotal: unknown;
            tasksCompleted: unknown;
            tasksFailed: unknown;
            startedAt: unknown;
            completedAt: unknown;
            dismissedAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            progress?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Start a workflow run
     * @method POST /organizations/{organizationId}/projects/{projectId}/workflows/runs
     */
    createWorkflowRun: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            type: string;
            title?: string;
            input?: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Dismiss every finished workflow run
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs
     */
    dismissFinishedWorkflowRuns: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        dismissed: number;
    }>;
}
/**
 * Projects API methods
 */
declare class ProjectsResource extends BaseResource {
    /**
     * Apply Mind cleanup to finished work
     * @method POST /organizations/{organizationId}/projects/{projectId}/mind/cleanup
     */
    cleanUpMind: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        archived: number;
        deleted: number;
    }>;
    /**
     * Get a project by slug
     * @method GET /organizations/{organizationId}/projects/by-slug/{projectSlug}
     */
    getProjectBySlug: ({ organizationId, projectSlug, }: {
        organizationId: string;
        projectSlug: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        name: string;
        slug: string;
        description?: string;
        logoUrl?: string;
        defaultLocale: string;
        enabledLocales: Array<string>;
        namesNeverTranslated: Array<string>;
        mindEnabled: boolean;
        mindCleanup: "off" | "archive";
        mindMonthlyBudgetCents: number;
        documentChecksEnabled: boolean;
        aiEntityConfig: Record<string, unknown>;
        isActive: boolean;
        purgeAfter?: string;
        createdAt: string;
        updatedAt: string;
        apps?: Array<{
            id: unknown;
            appType: unknown;
            name: unknown;
            slug: unknown;
        }>;
    }>;
    /**
     * Search project knowledge
     * @method GET /organizations/{organizationId}/projects/{projectId}/search
     */
    searchSources: ({ organizationId, projectId, page, pageSize, lite, sort, search, sourceType, sourceId, similarity, query, limit, sourceTypes, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        sourceType?: string;
        sourceId?: string;
        similarity?: string;
        query: string;
        limit?: string;
        sourceTypes?: string[];
    }, call?: CallOptions) => Promise<{
        data: Array<{
            sourceType: unknown;
            sourceId: unknown;
            content: unknown;
            similarity: unknown;
            relevance: unknown;
            matchedWords: unknown;
            metadata?: unknown;
            outOfDate?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * List published content paths
     * @method GET /organizations/{organizationId}/projects/{projectId}/urls
     */
    listProjectUrls: ({ organizationId, projectId, page, pageSize, lite, sort, search, app, type, id, path, }: {
        organizationId: string;
        projectId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        app?: string;
        type?: string;
        id?: string;
        path?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            name: unknown;
            path: unknown;
            host: unknown;
            type: unknown;
            app: unknown;
            seo?: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get a project
     * @method GET /organizations/{organizationId}/projects/{projectId}
     */
    getProject: ({ organizationId, projectId, }: {
        organizationId: string;
        projectId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        organizationId: string;
        name: string;
        slug: string;
        description?: string;
        logoUrl?: string;
        defaultLocale: string;
        enabledLocales: Array<string>;
        namesNeverTranslated: Array<string>;
        mindEnabled: boolean;
        mindCleanup: "off" | "archive";
        mindMonthlyBudgetCents: number;
        documentChecksEnabled: boolean;
        aiEntityConfig: Record<string, unknown>;
        isActive: boolean;
        purgeAfter?: string;
        createdAt: string;
        updatedAt: string;
        apps?: Array<{
            id: unknown;
            appType: unknown;
            name: unknown;
            slug: unknown;
        }>;
    }>;
    /**
     * List projects
     * @method GET /organizations/{organizationId}/projects
     */
    listProjects: ({ organizationId, page, pageSize, lite, sort, search, name, slug, createdAt, updatedAt, }: {
        organizationId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        slug?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            organizationId: unknown;
            name: unknown;
            slug: unknown;
            description?: unknown;
            logoUrl?: unknown;
            defaultLocale: unknown;
            enabledLocales: unknown;
            namesNeverTranslated: unknown;
            mindEnabled: unknown;
            mindCleanup: unknown;
            mindMonthlyBudgetCents: unknown;
            documentChecksEnabled: unknown;
            aiEntityConfig?: unknown;
            isActive: unknown;
            purgeAfter?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
            apps?: unknown;
            canAddFiles: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Socials API methods
 */
declare class SocialsResource extends BaseResource {
    /**
     * Forget a stranger's social account
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/engagement/forget
     */
    forgetSocialEngagementAccount: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            account: string;
        };
    }, call?: CallOptions) => Promise<{
        forgotten: number;
    }>;
    /**
     * Publish a social post
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/{postId}/publish
     */
    publishSocialPost: ({ organizationId, projectId, appId, postId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        postId: string;
        data: {
            publishTargetIds?: Array<string>;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        content: string;
        media: Array<string>;
        status: unknown;
        scheduledAt: string | null;
        publishedAt: string | null;
        error: string | null;
        createdAt: string;
        updatedAt: string;
        targets?: Array<{
            id: unknown;
            publishTargetId: unknown;
            platform: unknown;
            label: unknown;
            status: unknown;
            textOverride: unknown;
            platformPostId: unknown;
            platformUrl: unknown;
            error: unknown;
            publishedAt: unknown;
        }>;
    }>;
    /**
     * Draft a social post from a brief
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/draft
     */
    draftSocialPost: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            brief: string;
            publishTargetIds: Array<string>;
            media?: Array<string>;
            scheduledAt?: string | null;
            link?: {
                url: string;
                title?: string;
                description?: string;
            };
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Replace a publish target's credential
     * @method PUT /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}/credentials
     */
    replaceSocialPublishTargetCredentials: ({ organizationId, projectId, appId, targetId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        targetId: string;
        data: {
            credentials: Record<string, unknown>;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        platform: string;
        label: string;
        hasCredential: boolean;
        credentialHint: string | null;
        enabled: boolean;
        voice: string | null;
        authorizationExpiresAt: string | null;
        lastUsedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get a publish target
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
     */
    getSocialPublishTarget: ({ organizationId, projectId, appId, targetId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        targetId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        platform: string;
        label: string;
        hasCredential: boolean;
        credentialHint: string | null;
        enabled: boolean;
        voice: string | null;
        authorizationExpiresAt: string | null;
        lastUsedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Update a publish target
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
     */
    updateSocialPublishTarget: ({ organizationId, projectId, appId, targetId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        targetId: string;
        data: {
            label?: string;
            enabled?: boolean;
            voice?: string | null;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        platform: string;
        label: string;
        hasCredential: boolean;
        credentialHint: string | null;
        enabled: boolean;
        voice: string | null;
        authorizationExpiresAt: string | null;
        lastUsedAt: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List publish targets
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets
     */
    listSocialPublishTargets: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, platform, enabled, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        platform?: string;
        enabled?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            platform: unknown;
            label: unknown;
            hasCredential: unknown;
            credentialHint: unknown;
            enabled: unknown;
            voice: unknown;
            authorizationExpiresAt: unknown;
            lastUsedAt: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
}
/**
 * Website API methods
 */
declare class WebsiteResource extends BaseResource {
    /**
     * Ask search engines to recrawl content
     * @method POST /organizations/{organizationId}/projects/{projectId}/content/search-index
     */
    submitContentToSearchEngines: ({ organizationId, projectId, data, }: {
        organizationId: string;
        projectId: string;
        data: {
            contentType: "chat" | "developer_doc" | "developers_landing" | "email" | "email_header" | "email_footer" | "form" | "kb_article" | "kb_landing" | "social_post" | "website_page" | "website_landing" | "website_blog_page" | "website_not_found_page" | "website_sign_in" | "website_post" | "website_header" | "website_footer" | "website_layout" | "website_dialog" | "website_sidebar";
            contentId: string;
        };
    }, call?: CallOptions) => Promise<{
        submitted: boolean;
        reason?: string;
    }>;
    /**
     * Get the one seeded blog archive page
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
     */
    getWebsiteBlogPage: ({ organizationId, projectId, appId, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Update the website blog archive page's title, slug, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
     */
    updateWebsiteBlogPageMeta: ({ organizationId, projectId, appId, data, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name?: string;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        isListed: boolean;
        draftId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        layoutName?: string | null;
        headerName?: string | null;
        footerName?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get a site's cookie consent settings
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/consent
     */
    getWebsiteConsentSettings: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        bannerEnabled: boolean;
        bannerTitle?: string | null;
        bannerDescription?: string | null;
        privacyPolicyUrl?: string | null;
        cookiePolicyUrl?: string | null;
        statisticsCookiesEnabled: boolean;
        marketingCookiesEnabled: boolean;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get one dialog with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
     */
    getWebsiteDialog: ({ organizationId, projectId, appId, dialogId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        dialogId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete dialog
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
     */
    deleteWebsiteDialog: ({ organizationId, projectId, appId, dialogId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        dialogId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List popup dialogs (modals, banners, slide-ins) in a site, A to Z by name
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
     */
    listWebsiteDialogs: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a popup dialog, empty or holding its markup; nothing shows it until a link opens it
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
     */
    createWebsiteDialog: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get a site's custom domain
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains/{domainId}
     */
    getWebsiteCustomDomain: ({ organizationId, projectId, appId, domainId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        domainId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        domain: string;
        isGenerated: boolean;
        isVerified: boolean;
        isPrimary: boolean;
        isHome: boolean;
        verificationToken?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List a site's custom domains
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains
     */
    listWebsiteCustomDomains: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, isPrimary, isVerified, isGenerated, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        isPrimary?: string;
        isVerified?: string;
        isGenerated?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            appId: unknown;
            domain: unknown;
            isGenerated: unknown;
            isVerified: unknown;
            isPrimary: unknown;
            isHome: unknown;
            verificationToken?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get one website footer with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
     */
    getWebsiteFooter: ({ organizationId, projectId, appId, footerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        footerId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete website footer
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
     */
    deleteWebsiteFooter: ({ organizationId, projectId, appId, footerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        footerId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List a site's footers A to Z by name, each with its markup unless lite
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
     */
    listWebsiteFooters: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a reusable website footer, empty or holding its markup
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
     */
    createWebsiteFooter: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get one website header with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
     */
    getWebsiteHeader: ({ organizationId, projectId, appId, headerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        headerId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete website header
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
     */
    deleteWebsiteHeader: ({ organizationId, projectId, appId, headerId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        headerId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List a site's headers A to Z by name, each with its markup unless lite
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
     */
    listWebsiteHeaders: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a reusable website header, empty or holding its markup
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
     */
    createWebsiteHeader: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get the one seeded page at the site root
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
     */
    getWebsiteLanding: ({ organizationId, projectId, appId, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Update the website landing page's title, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
     */
    updateWebsiteLandingMeta: ({ organizationId, projectId, appId, data, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name?: string;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        isListed: boolean;
        draftId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        layoutName?: string | null;
        headerName?: string | null;
        footerName?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get one layout with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
     */
    getWebsiteLayout: ({ organizationId, projectId, appId, layoutId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        layoutId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete website layout
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
     */
    deleteWebsiteLayout: ({ organizationId, projectId, appId, layoutId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        layoutId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List page layouts available when creating a page, A to Z by name
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
     */
    listWebsiteLayouts: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a layout, empty or holding its markup; pages set layoutId to wear it
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
     */
    createWebsiteLayout: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
            forItems?: boolean;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get the one seeded not found page
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
     */
    getWebsiteNotFoundPage: ({ organizationId, projectId, appId, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Update the website not-found page's title, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
     */
    updateWebsiteNotFoundPageMeta: ({ organizationId, projectId, appId, data, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name?: string;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        content?: Array<Record<string, unknown>>;
        html?: string | null;
        locales?: Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        isListed: boolean;
        draftId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        layoutName?: string | null;
        headerName?: string | null;
        footerName?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get one page with its markup, copy, page fields and shell
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
     */
    getWebsitePage: ({ organizationId, projectId, appId, pageId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        pageId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete website page
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
     */
    deleteWebsitePage: ({ organizationId, projectId, appId, pageId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        pageId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a website page's title, slug, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
     */
    updateWebsitePageMeta: ({ organizationId, projectId, appId, pageId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        pageId: string;
        data: {
            name?: string;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        type: "page" | "post";
        name: string;
        title?: string | Record<string, unknown> | null;
        slug: string;
        path?: string;
        url?: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        status: "draft" | "published" | "scheduled";
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        scheduledPublishAt?: string | null;
        isListed?: boolean;
        requiresViewerAuth?: boolean;
        excerpt?: string | Record<string, unknown> | null;
        authorId?: string | null;
        authorName?: string | null;
        authorAvatar?: string | null;
        featuredImageUrl?: string | null;
        publishDate?: string | null;
        tags?: unknown;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        draftId?: string | null;
        layoutName?: string | null;
        headerName?: string | null;
        footerName?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List a site's pages with slug, live URL and publish status, A to Z by name
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
     */
    listWebsitePages: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, status, slug, isListed, layoutId, headerId, footerId, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        slug?: string;
        isListed?: string;
        layoutId?: string;
        headerId?: string;
        footerId?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            type: unknown;
            name: unknown;
            title?: unknown;
            slug: unknown;
            path?: unknown;
            url?: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            status: unknown;
            seo?: unknown;
            scheduledPublishAt?: unknown;
            isListed?: unknown;
            requiresViewerAuth?: unknown;
            excerpt?: unknown;
            authorId?: unknown;
            authorName?: unknown;
            authorAvatar?: unknown;
            featuredImageUrl?: unknown;
            publishDate?: unknown;
            tags?: unknown;
            layoutId?: unknown;
            headerId?: unknown;
            footerId?: unknown;
            backgroundColor?: unknown;
            draftId?: unknown;
            layoutName?: unknown;
            headerName?: unknown;
            footerName?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a page, empty or holding its markup; status defaults to published, live at once
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
     */
    createWebsitePage: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            slug: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
            status?: "draft" | "published";
            seo?: {
                title?: string | null | Record<string, unknown>;
                description?: string | null | Record<string, unknown>;
                image?: string | null;
                noindex?: boolean | null;
            };
            featuredImageUrl?: string | null;
            tags?: Array<string>;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            title?: string | Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get one blog post with its markup, copy, page fields and shell
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
     */
    getWebsitePost: ({ organizationId, projectId, appId, postId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        postId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete blog post
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
     */
    deleteWebsitePost: ({ organizationId, projectId, appId, postId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        postId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * Update a blog post's title, slug, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
     */
    updateWebsitePostMeta: ({ organizationId, projectId, appId, postId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        postId: string;
        data: {
            name?: string;
            authorName?: string | null;
            publishDate?: string | null;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        type: "page" | "post";
        name: string;
        title?: string | Record<string, unknown> | null;
        slug: string;
        path?: string;
        url?: string;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        status: "draft" | "published" | "scheduled";
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        scheduledPublishAt?: string | null;
        isListed?: boolean;
        requiresViewerAuth?: boolean;
        excerpt?: string | Record<string, unknown> | null;
        authorId?: string | null;
        authorName?: string | null;
        authorAvatar?: string | null;
        featuredImageUrl?: string | null;
        publishDate?: string | null;
        tags?: unknown;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        draftId?: string | null;
        layoutName?: string | null;
        headerName?: string | null;
        footerName?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List blog posts in a site, newest first, with author, tags and status
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
     */
    listWebsitePosts: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, status, slug, isListed, authorId, authorName, publishDate, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        status?: string;
        slug?: string;
        isListed?: string;
        authorId?: string;
        authorName?: string;
        publishDate?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            type: unknown;
            name: unknown;
            title?: unknown;
            slug: unknown;
            path?: unknown;
            url?: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            status: unknown;
            seo?: unknown;
            scheduledPublishAt?: unknown;
            isListed?: unknown;
            requiresViewerAuth?: unknown;
            excerpt?: unknown;
            authorId?: unknown;
            authorName?: unknown;
            authorAvatar?: unknown;
            featuredImageUrl?: unknown;
            publishDate?: unknown;
            tags?: unknown;
            layoutId?: unknown;
            headerId?: unknown;
            footerId?: unknown;
            backgroundColor?: unknown;
            draftId?: unknown;
            layoutName?: unknown;
            headerName?: unknown;
            footerName?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a blog post, empty or holding its markup; status defaults to draft
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
     */
    createWebsitePost: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            slug: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
            status?: "draft" | "published";
            isListed?: boolean;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | null | Record<string, unknown>;
            authorName?: string | null;
            featuredImageUrl?: string | null;
            publishDate?: string | null;
            tags?: Array<string>;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            scheduledPublishAt?: string | null;
            title?: string | Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get one sidebar with its markup and copy
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
     */
    getWebsiteSidebar: ({ organizationId, projectId, appId, sidebarId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        sidebarId: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Delete website sidebar
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
     */
    deleteWebsiteSidebar: ({ organizationId, projectId, appId, sidebarId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        sidebarId: string;
    }, call?: CallOptions) => Promise<{
        success: boolean;
        message?: string;
    }>;
    /**
     * List a site's sidebars A to Z by name, each with its markup unless lite
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
     */
    listWebsiteSidebars: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, name, createdAt, updatedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        name?: string;
        createdAt?: string;
        updatedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            id: unknown;
            projectId: unknown;
            name: unknown;
            content?: unknown;
            html?: unknown;
            locales?: unknown;
            draftId?: unknown;
            createdAt: unknown;
            updatedAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Create a reusable sidebar, empty or holding its markup
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
     */
    createWebsiteSidebar: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name: string;
            html?: string | null;
            locales?: Record<string, unknown> | null;
        };
    }, call?: CallOptions) => Promise<unknown>;
    /**
     * Get the one seeded sign-in page
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
     */
    getWebsiteSignInPage: ({ organizationId, projectId, appId, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        contentType: string;
        id: string;
        projectId: string;
        appId: string;
        name: string;
        html: string;
        locales: Record<string, unknown>;
        draftId: string | null;
        createdAt: string;
        updatedAt: string;
        layoutId: string | null;
        headerId: string | null;
        footerId: string | null;
        slug: string | null;
        title: unknown;
        status: string | null;
        publishedAt: string | null;
        scheduledPublishAt: string | null;
        seo: unknown;
        isListed: boolean | null;
        excerpt: unknown;
        tags: unknown;
        featuredImageUrl: string | null;
        backgroundColor: string | null;
        requiresViewerAuth: boolean | null;
        properties: Record<string, unknown>;
        style: {
            grammar: "html" | "mjml";
            theme: {
                light: unknown;
                dark: unknown;
                fontBody: unknown;
                fontHeading: unknown;
            };
            classes: Record<string, unknown>;
            attributes: Record<string, unknown>;
            filters: Record<string, unknown>;
            links: Record<string, unknown>;
            platform: string;
        };
        layout: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        header: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        footer: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        sidebar: {
            contentType: string;
            id: string;
            name: string;
        } | null;
        forms: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        dialogs: Array<{
            contentType: unknown;
            id: unknown;
            name: unknown;
        }>;
        collections: Record<string, unknown>;
    }>;
    /**
     * Update the website sign-in page's title, SEO, excerpt, tags, images and shell
     * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
     */
    updateWebsiteSignInPageMeta: ({ organizationId, projectId, appId, data, draftId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            name?: string;
            layoutId?: string | null;
            headerId?: string | null;
            footerId?: string | null;
            slug?: string;
            title?: string | Record<string, unknown> | null;
            seo?: {
                title?: string | Record<string, unknown> | null;
                description?: string | Record<string, unknown> | null;
                image?: null | string;
                noindex?: boolean | null;
            };
            excerpt?: string | Record<string, unknown> | null;
            tags?: Array<string> | null;
            featuredImageUrl?: null | string;
            backgroundColor?: null | string;
        };
        draftId?: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        projectId: string;
        name: string;
        content?: Array<Record<string, unknown>>;
        html?: null | string;
        locales?: Record<string, unknown> | null;
        seo?: {
            title?: string | Record<string, unknown> | null;
            description?: string | Record<string, unknown> | null;
            image?: null | string;
            noindex?: boolean | null;
        };
        draftId?: string | null;
        layoutId?: string | null;
        headerId?: string | null;
        footerId?: string | null;
        backgroundColor?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * List a site's tags
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tags
     */
    listWebsiteTags: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, tag, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        tag?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<string>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Get a site's tracking settings
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tracking
     */
    getWebsiteTrackingSettings: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        id: string;
        appId: string;
        googleTagManagerId?: string | null;
        createdAt: string;
        updatedAt: string;
    }>;
    /**
     * Get existing page slugs and each page's layout, to avoid duplicate slugs
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/urls
     */
    getWebsiteUrls: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        slugs: Array<string>;
        entries: Array<{
            slug: unknown;
            name: unknown;
            layoutId: unknown;
        }>;
    }>;
    /**
     * Get a site's Apple sign-in state
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/apple
     */
    getWebsiteViewerApple: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        offered: boolean;
        available: boolean;
    }>;
    /**
     * Get a site's viewer sign-in settings
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth
     */
    getWebsiteViewerAuth: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        enabled: boolean;
        tenantId: string | null;
        accessModel: "invite" | "capture" | "registration";
    }>;
    /**
     * Get a site's viewer SSO providers
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/sso
     */
    getWebsiteViewerSso: ({ organizationId, projectId, appId, }: {
        organizationId: string;
        projectId: string;
        appId: string;
    }, call?: CallOptions) => Promise<{
        providers: Array<{
            providerId: unknown;
            kind: unknown;
            displayName: unknown;
        }>;
    }>;
    /**
     * Remove a website viewer
     * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers/{uid}
     */
    removeWebsiteViewer: ({ organizationId, projectId, appId, uid, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        uid: string;
    }, call?: CallOptions) => Promise<{
        uid: string;
    }>;
    /**
     * List website viewers
     * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
     */
    listWebsiteViewers: ({ organizationId, projectId, appId, page, pageSize, lite, sort, search, signedInAt, invitedAt, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        page?: string;
        pageSize?: string;
        lite?: string;
        sort?: string;
        search?: string;
        signedInAt?: string;
        invitedAt?: string;
    }, call?: CallOptions) => Promise<{
        data: Array<{
            personId: unknown;
            uid: unknown;
            email: unknown;
            displayName: unknown;
            invitedAt: unknown;
            signedInAt: unknown;
            hasSignedIn: unknown;
            lastActivityAt: unknown;
        }>;
        meta: {
            total: number;
            page: number;
            pageSize: number;
            pageCount: number;
        };
    }>;
    /**
     * Invite a website viewer
     * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
     */
    inviteWebsiteViewer: ({ organizationId, projectId, appId, data, }: {
        organizationId: string;
        projectId: string;
        appId: string;
        data: {
            email: string;
        };
    }, call?: CallOptions) => Promise<{
        email: string;
        personId: string;
        created: boolean;
        sent: boolean;
    }>;
}
declare class GiantContextClient {
    private baseUrl;
    private timeout;
    private apiKey;
    private jwtToken;
    private tokenExpiresAt;
    constructor(config: GiantContextConfig);
    private send;
    private getToken;
    request<T>(url: string, options: RequestOptions): Promise<T>;
}
/**
 * GiantContext SDK
 *
 * @example
 * ```typescript
 * const gc = createGiantContext({ apiKey: process.env.GIANTCONTEXT_API_KEY! });
 *
 * // List your organizations
 * const { data: orgs } = await gc.me.listMyOrganizations({});
 *
 * // Get a project
 * const project = await gc.projects.getProject({ organizationId: "org-id", projectId: "project-id" });
 * ```
 */
declare class GiantContext {
    private client;
    apiKeys: APIKeysResource;
    analytics: AnalyticsResource;
    appMembers: AppMembersResource;
    bugReports: BugReportsResource;
    builder: BuilderResource;
    crm: CRMResource;
    chat: ChatResource;
    collections: CollectionsResource;
    contentVersions: ContentVersionsResource;
    developers: DevelopersResource;
    drafts: DraftsResource;
    email: EmailResource;
    featureRequests: FeatureRequestsResource;
    forms: FormsResource;
    health: HealthResource;
    ideas: IdeasResource;
    invitations: InvitationsResource;
    kb: KBResource;
    me: MeResource;
    organizationMembers: OrganizationMembersResource;
    organizations: OrganizationsResource;
    people: PeopleResource;
    plans: PlansResource;
    projectApps: ProjectAppsResource;
    projectBranding: ProjectBrandingResource;
    projectDomains: ProjectDomainsResource;
    projectFiles: ProjectFilesResource;
    projectFoundation: ProjectFoundationResource;
    projectLegalDocuments: ProjectLegalDocumentsResource;
    projectMembers: ProjectMembersResource;
    projectRedirects: ProjectRedirectsResource;
    projectTrash: ProjectTrashResource;
    projectVars: ProjectVarsResource;
    projectWellKnownFiles: ProjectWellKnownFilesResource;
    projectWorkflows: ProjectWorkflowsResource;
    projects: ProjectsResource;
    socials: SocialsResource;
    website: WebsiteResource;
    constructor(config: GiantContextConfig);
}
/**
 * Create a GiantContext SDK instance
 */
declare const createGiantContext: (config: GiantContextConfig) => GiantContext;

export { type CallOptions, GiantContext, type GiantContextConfig, GiantContextError, GiantContextTimeoutError, createGiantContext, createGiantContext as default };
