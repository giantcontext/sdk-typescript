/** @format */

// AUTO-GENERATED - DO NOT EDIT
// Run "pnpm generate:sdk" to regenerate from OpenAPI spec

// ============================================================================
// Types
// ============================================================================

export type GiantContextConfig = {
	/** API key (starts with gct_) */
	apiKey: string;
	/** Base URL for the API (default: https://api.giantcontext.com) */
	baseUrl?: string;
	/** Request timeout in milliseconds (default: 30000) */
	timeout?: number;
};

/** Options for one call, its last argument */
export type CallOptions = {
	/** This call's timeout in milliseconds, in place of the client's */
	timeout?: number;
};

type RequestOptions = {
	method: string;
	data?: unknown;
	params?: Record<string, unknown>;
	timeout?: number;
};

export class GiantContextError extends Error {
	status: number;
	body: string;

	constructor(status: number, body: string) {
		super(`HTTP ${status}: ${body}`);
		this.name = "GiantContextError";
		this.status = status;
		this.body = body;
	}
}

/** A call that had no complete answer within its timeout. Whether a write was applied is unknown. */
export class GiantContextTimeoutError extends Error {
	timeout: number;

	constructor(timeout: number, method: string, url: string) {
		super(`No answer in ${timeout} ms: ${method} ${url}`);
		this.name = "GiantContextTimeoutError";
		this.timeout = timeout;
	}
}

// ============================================================================
// Base Resource Class
// ============================================================================

class BaseResource {
	constructor(protected client: GiantContextClient) {}

	protected async request<T>(
		url: string,
		options: RequestOptions,
	): Promise<T> {
		return this.client.request<T>(url, options);
	}

	protected cleanParams(
		params: Record<string, unknown>,
	): Record<string, unknown> {
		return Object.fromEntries(
			Object.entries(params).filter(([_, v]) => v !== undefined),
		);
	}
}

// ============================================================================
// Resource Classes
// ============================================================================

/**
 * API Keys API methods
 */
class APIKeysResource extends BaseResource {
	/**
	 * List your own API keys across organizations; never returns the secret value
	 * @method GET /me/api-keys
	 */
	listMyApiKeys = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			organizationId,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
			organizationId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/api-keys`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			organizationId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List all API keys in an organization; metadata only, no secret values
	 * @method GET /organizations/{organizationId}/api-keys
	 */
	listOrganizationApiKeys = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			userId,
		}: {
			organizationId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
			userId?: string;
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/api-keys`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			userId,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Analytics API methods
 */
class AnalyticsResource extends BaseResource {
	/**
	 * Run an analytics report
	 * @method GET /organizations/{organizationId}/analytics/reports
	 */
	getAnalyticsReport = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			dimension,
			projectId,
			appId,
			startDate,
			endDate,
			interval,
			field,
			limit,
			action,
			appSlug,
			appType,
			browser,
			category,
			channel,
			city,
			contentType,
			countryCode,
			deviceType,
			endpoint,
			entityType,
			hostname,
			httpMethod,
			kind,
			locale,
			mimeType,
			model,
			os,
			outcome,
			part,
			payments,
			platform,
			project,
			projectSlug,
			rating,
			referrer,
			region,
			resource,
			resourceType,
			role,
			sign_ups,
			source,
			sourceType,
			status,
			statusCode,
			submissions,
			tag,
			template,
			type,
			utm_campaign,
			utm_content,
			utm_medium,
			utm_source,
			utm_term,
			writer,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const _endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/analytics/reports`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			dimension,
			projectId,
			appId,
			startDate,
			endDate,
			interval,
			field,
			limit,
			action,
			appSlug,
			appType,
			browser,
			category,
			channel,
			city,
			contentType,
			countryCode,
			deviceType,
			endpoint,
			entityType,
			hostname,
			httpMethod,
			kind,
			locale,
			mimeType,
			model,
			os,
			outcome,
			part,
			payments,
			platform,
			project,
			projectSlug,
			rating,
			referrer,
			region,
			resource,
			resourceType,
			role,
			sign_ups,
			source,
			sourceType,
			status,
			statusCode,
			submissions,
			tag,
			template,
			type,
			utm_campaign,
			utm_content,
			utm_medium,
			utm_source,
			utm_term,
			writer,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(_endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * App Members API methods
 */
class AppMembersResource extends BaseResource {
	/**
	 * Get an app member by ID
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members/{memberId}
	 */
	getAppMember = async (
		{
			organizationId,
			projectId,
			appId,
			memberId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			memberId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/members/${encodeURIComponent(String(memberId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List an app's members
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members
	 */
	listAppMembers = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			role?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/members`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Bug Reports API methods
 */
class BugReportsResource extends BaseResource {
	/**
	 * List bug reports you filed, with severity, status and GitHub issue link
	 * @method GET /me/bug-reports
	 */
	listMyBugReports = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			severity,
			source,
			reportCount,
			createdAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/bug-reports`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			severity,
			source,
			reportCount,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List comments for a bug report
	 * @method GET /me/bug-reports/{bugReportId}/comments
	 */
	listBugReportComments = async (
		{
			bugReportId,
			page,
			pageSize,
			lite,
			sort,
			search,
			author,
			source,
			createdAt,
		}: {
			bugReportId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			author?: string;
			source?: string;
			createdAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/bug-reports/${encodeURIComponent(String(bugReportId))}/comments`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			author,
			source,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Builder API methods
 */
class BuilderResource extends BaseResource {
	/**
	 * Delete an element from a document
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/delete
	 */
	deleteElement = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
				elementId: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		element: {
			id: string;
			markup: string;
			words: Record<string, unknown>;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/delete`;
		return this.request<{
			element: {
				id: string;
				markup: string;
				words: Record<string, unknown>;
			};
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Add an element to a document
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/insert
	 */
	insertElement = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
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
		},
		call?: CallOptions,
	): Promise<{
		element: {
			id: string;
			markup: string;
			words: Record<string, unknown>;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/insert`;
		return this.request<{
			element: {
				id: string;
				markup: string;
				words: Record<string, unknown>;
			};
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Change an element's attributes or words
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/update
	 */
	updateElement = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
				elementId: string;
				attributes?: Record<string, unknown>;
				words?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<{
		element: {
			id: string;
			markup: string;
			words: Record<string, unknown>;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/update`;
		return this.request<{
			element: {
				id: string;
				markup: string;
				words: Record<string, unknown>;
			};
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Move an element within its document
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/move
	 */
	moveElement = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
				elementId: string;
				intoId?: string;
				afterId?: string;
				beforeId?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		element: {
			id: string;
			markup: string;
			words: Record<string, unknown>;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/move`;
		return this.request<{
			element: {
				id: string;
				markup: string;
				words: Record<string, unknown>;
			};
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Set content visibility
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/visibility
	 */
	setContentVisibility = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "developer_doc"
					| "developers_landing"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_post";
				contentId: string;
				isListed?: boolean;
				requiresViewerAuth?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<{
		contentType: string;
		contentId: string;
		isListed: boolean;
		requiresViewerAuth: boolean;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/visibility`;
		return this.request<{
			contentType: string;
			contentId: string;
			isListed: boolean;
			requiresViewerAuth: boolean;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Unpublish content
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/unpublish
	 */
	unpublishContent = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post";
				contentId: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		contentType: string;
		contentId: string;
		status: string;
		alreadyInState: boolean;
		scheduledPublishAt?: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/unpublish`;
		return this.request<{
			contentType: string;
			contentId: string;
			status: string;
			alreadyInState: boolean;
			scheduledPublishAt?: string | null;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * List document kinds and their fields
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content/register
	 */
	getContentRegister = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		kinds: Array<{
			contentType: unknown;
			label: unknown;
			appType: unknown;
			offers: unknown;
			create: unknown;
			meta: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/register`;
		return this.request<{
			kinds: Array<{
				contentType: unknown;
				label: unknown;
				appType: unknown;
				offers: unknown;
				create: unknown;
				meta: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get a document's outline
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content/outline
	 */
	getContentOutline = async (
		{
			organizationId,
			projectId,
			contentType,
			contentId,
			elementId,
		}: {
			organizationId: string;
			projectId: string;
			contentType: string;
			contentId: string;
			elementId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/outline`;
		const params = this.cleanParams({ contentType, contentId, elementId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Publish content
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/publish
	 */
	publishContent = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post";
				contentId: string;
				publishAt?: string | null;
			};
		},
		call?: CallOptions,
	): Promise<{
		contentType: string;
		contentId: string;
		status: string;
		alreadyInState: boolean;
		scheduledPublishAt?: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/publish`;
		return this.request<{
			contentType: string;
			contentId: string;
			status: string;
			alreadyInState: boolean;
			scheduledPublishAt?: string | null;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Find a string or a block type inside content
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content/search
	 */
	searchContent = async (
		{
			organizationId,
			projectId,
			query,
			blockTypes,
			contentTypes,
			status,
			limit,
		}: {
			organizationId: string;
			projectId: string;
			query?: string;
			blockTypes?: string[];
			contentTypes?: string[];
			status?: string;
			limit?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/search`;
		const params = this.cleanParams({
			query,
			blockTypes,
			contentTypes,
			status,
			limit,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List an app's documents of one kind
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content/list
	 */
	listContents = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			contentType,
			appId,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			contentType: string;
			appId: string;
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/list`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			contentType,
			appId,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Read a document's words as Markdown
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content/text
	 */
	getContentText = async (
		{
			organizationId,
			projectId,
			contentType,
			contentId,
		}: {
			organizationId: string;
			projectId: string;
			contentType: string;
			contentId: string;
		},
		call?: CallOptions,
	): Promise<{
		contentType: string;
		contentId: string;
		locale: string;
		markdown: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/text`;
		const params = this.cleanParams({ contentType, contentId });
		return this.request<{
			contentType: string;
			contentId: string;
			locale: string;
			markdown: string;
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a document to edit
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content
	 */
	getContent = async (
		{
			organizationId,
			projectId,
			contentType,
			contentId,
		}: {
			organizationId: string;
			projectId: string;
			contentType: string;
			contentId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
		const params = this.cleanParams({ contentType, contentId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a document of any kind
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content
	 */
	createContent = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "developer_doc"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "website_page"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				appId: string;
				fields: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Replace a document's whole markup
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/content
	 */
	updateContent = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
				html: string;
				locales?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "PUT",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Delete a document
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/content
	 */
	deleteContent = async (
		{
			organizationId,
			projectId,
			contentType,
			contentId,
		}: {
			organizationId: string;
			projectId: string;
			contentType: string;
			contentId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
		const params = this.cleanParams({ contentType, contentId });
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", params, timeout: call?.timeout });
	};

	/**
	 * Change a document's fields
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/content
	 */
	updateContentMeta = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
				fields: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "PATCH",
			data,
			timeout: call?.timeout,
		});
	};
}

/**
 * CRM API methods
 */
class CRMResource extends BaseResource {
	/**
	 * Get a CRM activity
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities/{activityId}
	 */
	getCrmActivity = async (
		{
			organizationId,
			projectId,
			appId,
			activityId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			activityId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities/${encodeURIComponent(String(activityId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List a CRM app's activities
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
	 */
	listCrmActivities = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			contactId,
			companyId,
			dealId,
			writtenBy,
			createdAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			contactId,
			companyId,
			dealId,
			writtenBy,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Log a CRM activity
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
	 */
	logCrmActivity = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * List a company's CRM activities
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/activities
	 */
	listCrmCompanyActivities = async (
		{
			organizationId,
			projectId,
			appId,
			companyId,
			page,
			pageSize,
			lite,
			sort,
			search,
			writtenBy,
			contactId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}/activities`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			writtenBy,
			contactId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List a company's CRM contacts
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/contacts
	 */
	listCrmCompanyContacts = async (
		{
			organizationId,
			projectId,
			appId,
			companyId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}/contacts`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List the activity of a company's people
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/edges
	 */
	listCrmCompanyTimeline = async (
		{
			organizationId,
			projectId,
			appId,
			companyId,
			page,
			pageSize,
			lite,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			companyId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}/edges`;
		const params = this.cleanParams({ page, pageSize, lite });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a CRM company
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}
	 */
	getCrmCompany = async (
		{
			organizationId,
			projectId,
			appId,
			companyId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			companyId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List CRM companies
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies
	 */
	listCrmCompanies = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			industry,
			size,
			email,
			website,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			industry,
			size,
			email,
			website,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a CRM deal
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
	 */
	getCrmDeal = async (
		{
			organizationId,
			projectId,
			appId,
			dealId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			dealId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals/${encodeURIComponent(String(dealId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete deal
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
	 */
	deleteCrmDeal = async (
		{
			organizationId,
			projectId,
			appId,
			dealId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			dealId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals/${encodeURIComponent(String(dealId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update deal
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/{dealId}
	 */
	updateCrmDeal = async (
		{
			organizationId,
			projectId,
			appId,
			dealId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals/${encodeURIComponent(String(dealId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List CRM deals
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals
	 */
	listCrmDeals = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			stage,
			outcome,
			companyId,
			personId,
			expectedClose,
			closedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			stage,
			outcome,
			companyId,
			personId,
			expectedClose,
			closedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create deal
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals
	 */
	createCrmDeal = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Report a CRM app's deals
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/deals/report
	 */
	getCrmDealReport = async (
		{
			organizationId,
			projectId,
			appId,
			startDate,
			endDate,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			startDate?: string;
			endDate?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/deals/report`;
		const params = this.cleanParams({ startDate, endDate });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Chat API methods
 */
class ChatResource extends BaseResource {
	/**
	 * Get a chat conversation
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}
	 */
	getChatConversation = async (
		{
			organizationId,
			projectId,
			appId,
			conversationId,
			cursor,
			cursorId,
			direction,
			limit,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			conversationId: string;
			cursor?: string;
			cursorId?: string;
			direction?: string;
			limit?: string;
		},
		call?: CallOptions,
	): Promise<{
		id: string;
		projectId?: string | null;
		userId?: string | null;
		visitorId?: string | null;
		title?: string | null;
		messageCount: number;
		positiveFeedbackCount?: number;
		negativeFeedbackCount?: number;
		escalationCount?: number;
		latestEscalationStatus?:
			| "collecting_contact"
			| "collecting_summary"
			| "submitted"
			| "cancelled"
			| "answered"
			| null;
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}`;
		const params = this.cleanParams({ cursor, cursorId, direction, limit });
		return this.request<{
			id: string;
			projectId?: string | null;
			userId?: string | null;
			visitorId?: string | null;
			title?: string | null;
			messageCount: number;
			positiveFeedbackCount?: number;
			negativeFeedbackCount?: number;
			escalationCount?: number;
			latestEscalationStatus?:
				| "collecting_contact"
				| "collecting_summary"
				| "submitted"
				| "cancelled"
				| "answered"
				| null;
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Reply into a chat conversation as a human operator
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/reply
	 */
	replyToChatConversation = async (
		{
			organizationId,
			projectId,
			appId,
			conversationId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			conversationId: string;
			data: {
				content: string;
				onlyIfFree?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/reply`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Take over a chat conversation from the AI
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
	 */
	takeOverChatConversation = async (
		{
			organizationId,
			projectId,
			appId,
			conversationId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			conversationId: string;
		},
		call?: CallOptions,
	): Promise<{
		heldByUserId: string | null;
		heldAt: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/takeover`;
		return this.request<{
			heldByUserId: string | null;
			heldAt: string | null;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Release a chat conversation back to the AI
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
	 */
	releaseChatConversation = async (
		{
			organizationId,
			projectId,
			appId,
			conversationId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			conversationId: string;
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/takeover`;
		return this.request<unknown>(endpoint, {
			method: "DELETE",
			timeout: call?.timeout,
		});
	};

	/**
	 * Get a chat visitor's activity trail
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/timeline
	 */
	getChatConversationTimeline = async (
		{
			organizationId,
			projectId,
			appId,
			conversationId,
			page,
			pageSize,
			lite,
			limit,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			conversationId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			limit?: number;
		},
		call?: CallOptions,
	): Promise<
		Array<{
			id: string;
			projectId: string;
			at: string;
			actorType: "visitor" | "user" | "email";
			actorId: string;
			objectType?: string | null;
			objectId?: string | null;
			statement: string;
			facts?: Record<string, unknown>;
		}>
	> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/timeline`;
		const params = this.cleanParams({ page, pageSize, lite, limit });
		return this.request<
			Array<{
				id: string;
				projectId: string;
				at: string;
				actorType: "visitor" | "user" | "email";
				actorId: string;
				objectType?: string | null;
				objectId?: string | null;
				statement: string;
				facts?: Record<string, unknown>;
			}>
		>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List chat conversations
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations
	 */
	listChatConversations = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			visitorId,
			userId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			visitorId,
			userId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get the chat a chat app shows on a site
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/document
	 */
	getChatDocument = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/document`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List chat escalations
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/escalations
	 */
	listChatEscalations = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			visitorEmail,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/escalations`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			visitorEmail,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Collections API methods
 */
class CollectionsResource extends BaseResource {
	/**
	 * Read one item of a collection
	 * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
	 */
	getCollectionItem = async (
		{
			organizationId,
			projectId,
			collectionKey,
			itemId,
			appId,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			itemId: string;
			appId?: string;
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
		const params = this.cleanParams({ appId });
		return this.request<Record<string, unknown>>(endpoint, {
			method: "GET",
			params,
			timeout: call?.timeout,
		});
	};

	/**
	 * Remove an item from a collection
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
	 */
	deleteCollectionItem = async (
		{
			organizationId,
			projectId,
			collectionKey,
			itemId,
			appId,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			itemId: string;
			appId?: string;
		},
		call?: CallOptions,
	): Promise<{
		deleted: "true";
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
		const params = this.cleanParams({ appId });
		return this.request<{
			deleted: "true";
		}>(endpoint, { method: "DELETE", params, timeout: call?.timeout });
	};

	/**
	 * Change an item of a collection
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
	 */
	updateCollectionItem = async (
		{
			organizationId,
			projectId,
			collectionKey,
			itemId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			itemId: string;
			data: {
				appId?: string;
				item: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "PATCH",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * List a collection's readers
	 * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/readers
	 */
	listCollectionReaders = async (
		{
			organizationId,
			projectId,
			collectionKey,
			page,
			pageSize,
			lite,
			handle,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			handle?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/readers`;
		const params = this.cleanParams({ page, pageSize, lite, handle });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List a collection's items
	 * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
	 */
	listCollectionItems = async (
		{
			organizationId,
			projectId,
			collectionKey,
			page,
			pageSize,
			lite,
			appId,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			appId?: string;
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items`;
		const params = this.cleanParams({ page, pageSize, lite, appId });
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Add an item to a collection
	 * @method POST /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
	 */
	createCollectionItem = async (
		{
			organizationId,
			projectId,
			collectionKey,
			data,
		}: {
			organizationId: string;
			projectId: string;
			collectionKey: string;
			data: {
				appId?: string;
				item: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Read the collection register
	 * @method GET /organizations/{organizationId}/projects/{projectId}/collections
	 */
	getCollectionRegister = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * Content Versions API methods
 */
class ContentVersionsResource extends BaseResource {
	/**
	 * Restore a content version
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}/restore
	 */
	restoreContentVersion = async (
		{
			organizationId,
			projectId,
			versionId,
		}: { organizationId: string; projectId: string; versionId: string },
		call?: CallOptions,
	): Promise<{
		contentType: string;
		contentId: string;
		restoredFromVersion: number;
		newVersion: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content-versions/${encodeURIComponent(String(versionId))}/restore`;
		return this.request<{
			contentType: string;
			contentId: string;
			restoredFromVersion: number;
			newVersion: number;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Get a content version
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}
	 */
	getContentVersion = async (
		{
			organizationId,
			projectId,
			versionId,
		}: { organizationId: string; projectId: string; versionId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content-versions/${encodeURIComponent(String(versionId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List a document's version history
	 * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions
	 */
	listContentVersions = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			source,
			createdBy,
			version,
			createdAt,
			contentType,
			contentId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content-versions`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			source,
			createdBy,
			version,
			createdAt,
			contentType,
			contentId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Developers API methods
 */
class DevelopersResource extends BaseResource {
	/**
	 * Get one category's own fields
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
	 */
	getDevelopersDocCategory = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "GET",
			timeout: call?.timeout,
		});
	};

	/**
	 * Delete developer doc category
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
	 */
	deleteDevelopersDocCategory = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Edit a developer docs category's text
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
	 */
	updateDevelopersDocCategoryMeta = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
			data: {
				name?: string;
				title?: string | Record<string, unknown> | null;
				description?: string | Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "PATCH",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * List developer docs categories
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
	 */
	listDevelopersDocCategories = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			icon,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			icon,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a developer docs category
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
	 */
	createDevelopersDocCategory = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get one doc with its markup, copy, page fields and shell
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
	 */
	getDevelopersDoc = async (
		{
			organizationId,
			projectId,
			appId,
			docId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			docId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete developer doc
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
	 */
	deleteDevelopersDoc = async (
		{
			organizationId,
			projectId,
			appId,
			docId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			docId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a developer doc's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
	 */
	updateDevelopersDocMeta = async (
		{
			organizationId,
			projectId,
			appId,
			docId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List docs in a developer portal, newest first
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
	 */
	listDevelopersDocs = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			isListed,
			categoryId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			isListed,
			categoryId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a doc, empty or holding its markup; slug must be unique, status defaults to draft
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
	 */
	createDevelopersDoc = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Update the developer portal landing page's title, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/landing
	 */
	updateDevelopersLandingMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
			draftId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/landing`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, params, timeout: call?.timeout });
	};

	/**
	 * Get the SDK and OpenAPI sync status and recent runs; diagnostic only, starts nothing
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/sync-logs
	 */
	getDevelopersSyncLogs = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/sync-logs`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * Drafts API methods
 */
class DraftsResource extends BaseResource {
	/**
	 * Unarchive a draft
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/unarchive
	 */
	unarchiveDraft = async (
		{
			organizationId,
			projectId,
			draftId,
		}: { organizationId: string; projectId: string; draftId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}/unarchive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Archive a draft
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/archive
	 */
	archiveDraft = async (
		{
			organizationId,
			projectId,
			draftId,
		}: { organizationId: string; projectId: string; draftId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}/archive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Draft AI edits to existing content
	 * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/edit
	 */
	generateEditDraft = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		draftId: string;
		status: unknown;
		packageId?: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/generate/edit`;
		return this.request<{
			draftId: string;
			status: unknown;
			packageId?: string | null;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get a draft and its build status
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
	 */
	getDraft = async (
		{
			organizationId,
			projectId,
			draftId,
			lite,
		}: {
			organizationId: string;
			projectId: string;
			draftId: string;
			lite?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}`;
		const params = this.cleanParams({ lite });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Delete a draft
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
	 */
	deleteDraft = async (
		{
			organizationId,
			projectId,
			draftId,
		}: { organizationId: string; projectId: string; draftId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Draft new content from a prompt
	 * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/new
	 */
	generateNewDraft = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		draftId: string;
		status: unknown;
		packageId?: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/generate/new`;
		return this.request<{
			draftId: string;
			status: unknown;
			packageId?: string | null;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Create a copy-on-write draft of existing content for manual editing, no AI
	 * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/edit
	 */
	createEditDraft = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "social_post"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				resourceId: string;
				prompt?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		draftId: string;
		status: unknown;
		packageId?: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/edit`;
		return this.request<{
			draftId: string;
			status: unknown;
			packageId?: string | null;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * List a project's drafts
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts
	 */
	listDrafts = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			name,
			prompt,
			contentType,
			createdAt,
			updatedAt,
			includeArchived,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			name,
			prompt,
			contentType,
			createdAt,
			updatedAt,
			includeArchived,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Email API methods
 */
class EmailResource extends BaseResource {
	/**
	 * Send transactional email
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/actions/send
	 */
	sendTransactionalEmail = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		error?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/actions/send`;
		return this.request<{
			success: boolean;
			error?: string;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get a contact's email timeline
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/contacts/{contactId}/timeline
	 */
	getContactEmailTimeline = async (
		{
			organizationId,
			projectId,
			appId,
			contactId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			contactId: string;
		},
		call?: CallOptions,
	): Promise<{
		contactId: string;
		draftId: string | null;
		entries: Array<{
			send: unknown;
			emailName: unknown;
			emailSlug: unknown;
			stats: unknown;
			replies: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/contacts/${encodeURIComponent(String(contactId))}/timeline`;
		return this.request<{
			contactId: string;
			draftId: string | null;
			entries: Array<{
				send: unknown;
				emailName: unknown;
				emailSlug: unknown;
				stats: unknown;
				replies: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get one email with its markup, copy, subject and status
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
	 */
	getEmail = async (
		{
			organizationId,
			projectId,
			appId,
			emailId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			emailId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete email
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
	 */
	deleteEmail = async (
		{
			organizationId,
			projectId,
			appId,
			emailId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			emailId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update an email's name, slug, subject, preheader, send-trigger sentence, header and footer, not its markup or status
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
	 */
	updateEmailMeta = async (
		{
			organizationId,
			projectId,
			appId,
			emailId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List emails in an email app, A to Z by name unless sorted
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails
	 */
	listEmails = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			name,
			headerId,
			footerId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			name,
			headerId,
			footerId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get one email footer with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
	 */
	getEmailFooter = async (
		{
			organizationId,
			projectId,
			appId,
			footerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			footerId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete email footer
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
	 */
	deleteEmailFooter = async (
		{
			organizationId,
			projectId,
			appId,
			footerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			footerId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List footers in an email app, A to Z by name unless sorted
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
	 */
	listEmailFooters = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a reusable email footer, empty or holding its markup
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
	 */
	createEmailFooter = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get one email header with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
	 */
	getEmailHeader = async (
		{
			organizationId,
			projectId,
			appId,
			headerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			headerId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete email header
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
	 */
	deleteEmailHeader = async (
		{
			organizationId,
			projectId,
			appId,
			headerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			headerId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List headers in an email app, A to Z by name unless sorted
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
	 */
	listEmailHeaders = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a reusable email header, empty or holding its markup
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
	 */
	createEmailHeader = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Cancel a newsletter
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters/{newsletterId}/cancel
	 */
	cancelEmailNewsletter = async (
		{
			organizationId,
			projectId,
			appId,
			newsletterId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			newsletterId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/newsletters/${encodeURIComponent(String(newsletterId))}/cancel`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * List newsletters
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters
	 */
	listEmailNewsletters = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			emailId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			emailId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/newsletters`;
		const params = this.cleanParams({ page, pageSize, lite, sort, emailId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Send an email to the newsletter
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/newsletters
	 */
	createEmailNewsletter = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				emailId: string;
				scheduledFor?: string;
				dryRun?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/newsletters`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get an email send
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
	 */
	getEmailSend = async (
		{
			organizationId,
			projectId,
			appId,
			sendId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			sendId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends/${encodeURIComponent(String(sendId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Reschedule or cancel an email send
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
	 */
	updateEmailSend = async (
		{
			organizationId,
			projectId,
			appId,
			sendId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			sendId: string;
			data: {
				status?: "planned" | "queued" | "cancelled";
				scheduledFor?: string | null;
				metadata?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends/${encodeURIComponent(String(sendId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List email sends
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
	 */
	listEmailSends = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			emailId,
			contactId,
			status,
			locale,
			recipientEmail,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			emailId,
			contactId,
			status,
			locale,
			recipientEmail,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create an email send
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
	 */
	createEmailSend = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};
}

/**
 * Feature Requests API methods
 */
class FeatureRequestsResource extends BaseResource {
	/**
	 * List everyone's feature requests ranked by votes, showing whether you voted
	 * @method GET /me/feature-requests/popular
	 */
	listPopularFeatureRequests = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			voteCount,
			createdAt,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			status?: string;
			priority?: string;
			voteCount?: string;
			createdAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/feature-requests/popular`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			voteCount,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List feature requests you filed, with status, vote count and GitHub issue link
	 * @method GET /me/feature-requests
	 */
	listMyFeatureRequests = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			source,
			voteCount,
			createdAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/feature-requests`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			source,
			voteCount,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List comments for a feature request
	 * @method GET /me/feature-requests/{featureRequestId}/comments
	 */
	listFeatureRequestComments = async (
		{
			featureRequestId,
			page,
			pageSize,
			lite,
			sort,
			search,
			author,
			source,
			createdAt,
		}: {
			featureRequestId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			author?: string;
			source?: string;
			createdAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/feature-requests/${encodeURIComponent(String(featureRequestId))}/comments`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			author,
			source,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Forms API methods
 */
class FormsResource extends BaseResource {
	/**
	 * Count a form's blocked submissions
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/blocked-submissions
	 */
	getFormBlockedSubmissions = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
			windowDays,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			formId: string;
			windowDays?: number;
		},
		call?: CallOptions,
	): Promise<{
		windowDays: number;
		total: number;
		byReason: Array<{
			reason: unknown;
			count: unknown;
			lastAt: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/blocked-submissions`;
		const params = this.cleanParams({ windowDays });
		return this.request<{
			windowDays: number;
			total: number;
			byReason: Array<{
				reason: unknown;
				count: unknown;
				lastAt: unknown;
			}>;
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get one form's markup, copy and settings
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
	 */
	getForm = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			formId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete form
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
	 */
	deleteForm = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			formId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a form's name, description, settings and whether it accepts answers; not its markup or slug
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
	 */
	updateFormMeta = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * Get a form submission
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions/{submissionId}
	 */
	getFormSubmission = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
			submissionId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			formId: string;
			submissionId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/submissions/${encodeURIComponent(String(submissionId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Download a form's submissions as CSV
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions/export
	 */
	exportFormSubmissions = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
			search,
			createdAt,
			sort,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			formId: string;
			search?: string;
			createdAt?: string;
			sort?: string;
		},
		call?: CallOptions,
	): Promise<{
		filename: string;
		content: string;
		count: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/submissions/export`;
		const params = this.cleanParams({ search, createdAt, sort });
		return this.request<{
			filename: string;
			content: string;
			count: number;
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List a form's submissions
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions
	 */
	listFormSubmissions = async (
		{
			organizationId,
			projectId,
			appId,
			formId,
			page,
			pageSize,
			lite,
			sort,
			search,
			createdAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/submissions`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List forms in a Forms app with their submission counts, A to Z by name unless sorted
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms
	 */
	listForms = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			isActive,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			isActive,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Health API methods
 */
class HealthResource extends BaseResource {
	/**
	 * Get an LLM-generated message, proving the AI pipeline is live
	 * @method GET /health/echo
	 */
	getHealthEcho = async (
		call?: CallOptions,
	): Promise<{
		status: string;
		message?: string;
		error?: string;
	}> => {
		const endpoint = `/health/echo`;
		return this.request<{
			status: string;
			message?: string;
			error?: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * Ideas API methods
 */
class IdeasResource extends BaseResource {
	/**
	 * Unarchive an idea
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/unarchive
	 */
	unarchiveIdea = async (
		{
			organizationId,
			projectId,
			ideaId,
		}: { organizationId: string; projectId: string; ideaId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/unarchive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Approve an idea
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/approve
	 */
	approveIdea = async (
		{
			organizationId,
			projectId,
			ideaId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			ideaId: string;
			data: {
				contentType?: string;
				prompt?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/approve`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Archive an idea
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/archive
	 */
	archiveIdea = async (
		{
			organizationId,
			projectId,
			ideaId,
		}: { organizationId: string; projectId: string; ideaId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/archive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Dismiss an idea
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/dismiss
	 */
	dismissIdea = async (
		{
			organizationId,
			projectId,
			ideaId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			ideaId: string;
			data: {
				reason?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/dismiss`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get an idea's rationale and outline
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}
	 */
	getIdea = async (
		{
			organizationId,
			projectId,
			ideaId,
		}: { organizationId: string; projectId: string; ideaId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Where Mind stands on a project
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/status
	 */
	getMindStatus = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		waiting: number;
		queueSize: number;
		held: number;
		looking: boolean;
		lookedAt: string | null;
		caughtUp: boolean;
		holdReason: string | null;
		budgetCents: number;
		spentCents: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/status`;
		return this.request<{
			waiting: number;
			queueSize: number;
			held: number;
			looking: boolean;
			lookedAt: string | null;
			caughtUp: boolean;
			holdReason: string | null;
			budgetCents: number;
			spentCents: number;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List Mind ideas for a project
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas
	 */
	listIdeas = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			appId,
			contentType,
			targetContentType,
			operationKey,
			createdAt,
			updatedAt,
			includeArchived,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			priority,
			appId,
			contentType,
			targetContentType,
			operationKey,
			createdAt,
			updatedAt,
			includeArchived,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Start this project's idea generation now
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas
	 */
	startIdeaGeneration = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		started: boolean;
		runId: string | null;
		reason: string;
		pendingChunks: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas`;
		return this.request<{
			started: boolean;
			runId: string | null;
			reason: string;
			pendingChunks: number;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};
}

/**
 * Invitations API methods
 */
class InvitationsResource extends BaseResource {
	/**
	 * Resend an invitation
	 * @method POST /organizations/{organizationId}/invitations/{invitationId}/resend
	 */
	resendOrganizationInvitation = async (
		{
			organizationId,
			invitationId,
		}: { organizationId: string; invitationId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}/resend`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Get an invitation by ID
	 * @method GET /organizations/{organizationId}/invitations/{invitationId}
	 */
	getOrganizationInvitation = async (
		{
			organizationId,
			invitationId,
		}: { organizationId: string; invitationId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List organization invitations
	 * @method GET /organizations/{organizationId}/invitations
	 */
	listOrganizationInvitations = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			email,
		}: {
			organizationId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			role?: string;
			email?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			email,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * KB API methods
 */
class KBResource extends BaseResource {
	/**
	 * Get one article with its markup, copy, page fields and shell
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
	 */
	getKbArticle = async (
		{
			organizationId,
			projectId,
			appId,
			articleId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			articleId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete KB article
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
	 */
	deleteKbArticle = async (
		{
			organizationId,
			projectId,
			appId,
			articleId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			articleId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a knowledge base article's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
	 */
	updateKbArticleMeta = async (
		{
			organizationId,
			projectId,
			appId,
			articleId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List articles in one KB app, newest first
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
	 */
	listKbArticles = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			status,
			isListed,
			categoryId,
			createdAt,
			updatedAt,
			publishedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			status,
			isListed,
			categoryId,
			createdAt,
			updatedAt,
			publishedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create an article, empty or holding its markup; publishing also adds it to AI chat
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
	 */
	createKbArticle = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get a knowledge base category
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
	 */
	getKbCategory = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "GET",
			timeout: call?.timeout,
		});
	};

	/**
	 * Delete KB category
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
	 */
	deleteKbCategory = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a category's handle, public title and description; cannot re-slug, reorder or re-parent it
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
	 */
	updateKbCategoryMeta = async (
		{
			organizationId,
			projectId,
			appId,
			categoryId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			categoryId: string;
			data: {
				name?: string;
				title?: string | Record<string, unknown> | null;
				description?: string | Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<Record<string, unknown>> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
		return this.request<Record<string, unknown>>(endpoint, {
			method: "PATCH",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * List knowledge base categories
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
	 */
	listKbCategories = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			icon,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			slug,
			icon,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a category, optionally nested under a parent; order assigned automatically
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
	 */
	createKbCategory = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Update the knowledge base landing page's title, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/landing
	 */
	updateKbLandingMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/landing`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};
}

/**
 * Me API methods
 */
class MeResource extends BaseResource {
	/**
	 * List your suspension appeal thread, both your messages and admin replies
	 * @method GET /me/suspension-messages
	 */
	listMySuspensionMessages = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			authorType,
			authorId,
			createdAt,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			authorType?: string;
			authorId?: string;
			createdAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/suspension-messages`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			authorType,
			authorId,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List the caller's notifications, filterable by read status and type
	 * @method GET /me/notifications
	 */
	listMyNotifications = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			id,
			status,
			type,
			kind,
			scopeKind,
			scopeId,
			subject,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/notifications`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			id,
			status,
			type,
			kind,
			scopeKind,
			scopeId,
			subject,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List my organizations
	 * @method GET /me/organizations
	 */
	listMyOrganizations = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			createdAt,
			updatedAt,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
			slug?: string;
			createdAt?: string;
			updatedAt?: string;
		},
		call?: CallOptions,
	): Promise<{
		data: Array<Record<string, unknown>>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/me/organizations`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			createdAt,
			updatedAt,
		});
		return this.request<{
			data: Array<Record<string, unknown>>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List my pending invitations
	 * @method GET /me/invitations
	 */
	listMyInvitations = async (
		{
			page,
			pageSize,
			lite,
			sort,
			role,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			role?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/invitations`;
		const params = this.cleanParams({ page, pageSize, lite, sort, role });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List my activity
	 * @method GET /me/activities
	 */
	listMyActivities = async (
		{
			page,
			pageSize,
			lite,
			sort,
			search,
			action,
			resourceType,
		}: {
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			action?: string;
			resourceType?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me/activities`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			action,
			resourceType,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get my profile and memberships
	 * @method GET /me
	 */
	getMe = async (
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/me`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * Organization Members API methods
 */
class OrganizationMembersResource extends BaseResource {
	/**
	 * List a member's project access
	 * @method GET /organizations/{organizationId}/members/{memberId}/project-memberships
	 */
	listMemberProjectMemberships = async (
		{
			organizationId,
			memberId,
			page,
			pageSize,
			lite,
			sort,
			role,
			joinedAt,
		}: {
			organizationId: string;
			memberId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			role?: string;
			joinedAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/project-memberships`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			role,
			joinedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List a member's app access
	 * @method GET /organizations/{organizationId}/members/{memberId}/app-memberships
	 */
	listMemberAppMemberships = async (
		{
			organizationId,
			memberId,
			page,
			pageSize,
			lite,
			sort,
			appType,
			role,
			projectId,
		}: {
			organizationId: string;
			memberId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			appType?: string;
			role?: string;
			projectId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/app-memberships`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			appType,
			role,
			projectId,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get member activities
	 * @method GET /organizations/{organizationId}/members/{memberId}/activities
	 */
	listOrganizationMemberActivities = async (
		{
			organizationId,
			memberId,
			page,
			pageSize,
			lite,
			sort,
			search,
			action,
			resourceType,
		}: {
			organizationId: string;
			memberId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			action?: string;
			resourceType?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/activities`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			action,
			resourceType,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get an organization member
	 * @method GET /organizations/{organizationId}/members/{memberId}
	 */
	getOrganizationMember = async (
		{
			organizationId,
			memberId,
		}: { organizationId: string; memberId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List organization members
	 * @method GET /organizations/{organizationId}/members
	 */
	listOrganizationMembers = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			title,
			userId,
			invitedBy,
			joinedAt,
			invitedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			title,
			userId,
			invitedBy,
			joinedAt,
			invitedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Organizations API methods
 */
class OrganizationsResource extends BaseResource {
	/**
	 * Get a service account
	 * @method GET /organizations/{organizationId}/service-accounts/{accountId}
	 */
	getServiceAccount = async (
		{
			organizationId,
			accountId,
		}: { organizationId: string; accountId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/service-accounts/${encodeURIComponent(String(accountId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List an organization's service accounts, newest first
	 * @method GET /organizations/{organizationId}/service-accounts
	 */
	listServiceAccounts = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			email,
			createdAt,
		}: {
			organizationId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
			email?: string;
			createdAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/service-accounts`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			email,
			createdAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get an organization
	 * @method GET /organizations/{organizationId}
	 */
	getOrganization = async (
		{ organizationId }: { organizationId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get an organization by slug
	 * @method GET /organizations/by-slug/{slug}
	 */
	getOrganizationBySlug = async (
		{ slug }: { slug: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/by-slug/${encodeURIComponent(String(slug))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * People API methods
 */
class PeopleResource extends BaseResource {
	/**
	 * Approve a segment
	 * @method POST /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/approve
	 */
	approveSegment = async (
		{
			organizationId,
			projectId,
			segmentId,
		}: { organizationId: string; projectId: string; segmentId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}/approve`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * List a segment's members
	 * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/members
	 */
	listSegmentMembers = async (
		{
			organizationId,
			projectId,
			segmentId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
			locale,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}/members`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
			locale,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Preview a segment's members
	 * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/preview
	 */
	getSegmentPreview = async (
		{
			organizationId,
			projectId,
			segmentId,
		}: { organizationId: string; projectId: string; segmentId: string },
		call?: CallOptions,
	): Promise<{
		total: number;
		deliverable: number;
		sample: Array<{
			id: unknown;
			firstName: unknown;
			lastName: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}/preview`;
		return this.request<{
			total: number;
			deliverable: number;
			sample: Array<{
				id: unknown;
				firstName: unknown;
				lastName: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Erase a person — sever, scrub, retain
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/erasures
	 */
	erasePerson = async (
		{
			organizationId,
			projectId,
			personId,
		}: { organizationId: string; projectId: string; personId: string },
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/erasures`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			timeout: call?.timeout,
		});
	};

	/**
	 * Set a custom field on a person
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/people/{personId}/fields
	 */
	setPersonField = async (
		{
			organizationId,
			projectId,
			personId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			personId: string;
			data: {
				key: string;
				value: unknown;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/fields`;
		return this.request<{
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
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * List a person's timeline
	 * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}/edges
	 */
	listPersonTimeline = async (
		{
			organizationId,
			projectId,
			personId,
			page,
			pageSize,
			lite,
		}: {
			organizationId: string;
			projectId: string;
			personId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/edges`;
		const params = this.cleanParams({ page, pageSize, lite });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Tag a person
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
	 */
	tagPerson = async (
		{
			organizationId,
			projectId,
			personId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			personId: string;
			data: {
				tag: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/tags`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Remove a tag from a person
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
	 */
	untagPerson = async (
		{
			organizationId,
			projectId,
			personId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			personId: string;
			data: {
				tag: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/tags`;
		return this.request<{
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
		}>(endpoint, { method: "DELETE", data, timeout: call?.timeout });
	};

	/**
	 * List people's property keys
	 * @method GET /organizations/{organizationId}/projects/{projectId}/people/property-keys
	 */
	getPersonPropertyKeys = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		keys: Array<{
			key: unknown;
			people: unknown;
			sampleValues: unknown;
			sources: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/property-keys`;
		return this.request<{
			keys: Array<{
				key: unknown;
				people: unknown;
				sampleValues: unknown;
				sources: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Merge two person property keys
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people/property-keys
	 */
	mergePersonPropertyKeys = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				fromKey: string;
				toKey: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		peopleMoved: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/property-keys`;
		return this.request<{
			peopleMoved: number;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get a segment
	 * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
	 */
	getSegment = async (
		{
			organizationId,
			projectId,
			segmentId,
		}: { organizationId: string; projectId: string; segmentId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Update a segment
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
	 */
	updateSegment = async (
		{
			organizationId,
			projectId,
			segmentId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			segmentId: string;
			data: {
				name?: string;
				description?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * Delete a segment definition
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
	 */
	deleteSegment = async (
		{
			organizationId,
			projectId,
			segmentId,
		}: { organizationId: string; projectId: string; segmentId: string },
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
		return this.request<unknown>(endpoint, {
			method: "DELETE",
			timeout: call?.timeout,
		});
	};

	/**
	 * Get a person
	 * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}
	 */
	getPerson = async (
		{
			organizationId,
			projectId,
			personId,
		}: { organizationId: string; projectId: string; personId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Update person
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/people/{personId}
	 */
	updatePerson = async (
		{
			organizationId,
			projectId,
			personId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * Resolve a person by email address
	 * @method GET /organizations/{organizationId}/projects/{projectId}/people/by-email
	 */
	getPersonByEmail = async (
		{
			organizationId,
			projectId,
			email,
		}: { organizationId: string; projectId: string; email: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/by-email`;
		const params = this.cleanParams({ email });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Attach an email address to an anonymous visitor
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people/identify
	 */
	identify = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		outcome: "identified" | "suppressed";
		personId?: string;
		personCreated?: boolean;
		visitorLinked?: boolean;
		visitorReason?: "foreign" | "severed" | "suppressed";
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/identify`;
		return this.request<{
			outcome: "identified" | "suppressed";
			personId?: string;
			personCreated?: boolean;
			visitorLinked?: boolean;
			visitorReason?: "foreign" | "severed" | "suppressed";
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Import people from a file
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people/imports
	 */
	importPeople = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				fileName: string;
				content: string;
				encoding?: "text" | "base64";
				consented: boolean;
				dryRun?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/imports`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * The deletion ledger, newest first
	 * @method GET /organizations/{organizationId}/projects/{projectId}/erasures
	 */
	listErasures = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/erasures`;
		const params = this.cleanParams({ page, pageSize, lite });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List segments
	 * @method GET /organizations/{organizationId}/projects/{projectId}/segments
	 */
	listSegments = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments`;
		const params = this.cleanParams({ page, pageSize, lite });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a segment
	 * @method POST /organizations/{organizationId}/projects/{projectId}/segments
	 */
	createSegment = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				name: string;
				description: string;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * List people
	 * @method GET /organizations/{organizationId}/projects/{projectId}/people
	 */
	listPeople = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
			locale,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			source,
			title,
			department,
			locale,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create person
	 * @method POST /organizations/{organizationId}/projects/{projectId}/people
	 */
	createPerson = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Record something a visitor did
	 * @method POST /organizations/{organizationId}/projects/{projectId}/edges
	 */
	track = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/edges`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};
}

/**
 * Plans API methods
 */
class PlansResource extends BaseResource {
	/**
	 * Unarchive a plan
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/unarchive
	 */
	unarchivePlan = async (
		{
			organizationId,
			projectId,
			planId,
		}: { organizationId: string; projectId: string; planId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/unarchive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Approve a plan
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/approve
	 */
	approvePlan = async (
		{
			organizationId,
			projectId,
			planId,
		}: { organizationId: string; projectId: string; planId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/approve`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Archive a plan
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/archive
	 */
	archivePlan = async (
		{
			organizationId,
			projectId,
			planId,
		}: { organizationId: string; projectId: string; planId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/archive`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Reject a plan
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/reject
	 */
	rejectPlan = async (
		{
			organizationId,
			projectId,
			planId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			planId: string;
			data: {
				reason?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/reject`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get a plan and its paper trail
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}
	 */
	getPlan = async (
		{
			organizationId,
			projectId,
			planId,
		}: { organizationId: string; projectId: string; planId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List Mind plans for a project
	 * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans
	 */
	listPlans = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			status,
			contentType,
			targetContentType,
			ideaId,
			createdAt,
			updatedAt,
			startedAt,
			completedAt,
			includeArchived,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			status,
			contentType,
			targetContentType,
			ideaId,
			createdAt,
			updatedAt,
			startedAt,
			completedAt,
			includeArchived,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Apps API methods
 */
class ProjectAppsResource extends BaseResource {
	/**
	 * Get a project app by slug
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/by-slug/{appSlug}
	 */
	getProjectAppBySlug = async (
		{
			organizationId,
			projectId,
			appSlug,
		}: { organizationId: string; projectId: string; appSlug: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/by-slug/${encodeURIComponent(String(appSlug))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get an app's settings
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
	 */
	getAppSettings = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		appId: string;
		appType: string;
		summary: string;
		schema: Record<string, unknown>;
		settings: Record<string, unknown>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/settings`;
		return this.request<{
			appId: string;
			appType: string;
			summary: string;
			schema: Record<string, unknown>;
			settings: Record<string, unknown>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Update an app's settings
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
	 */
	updateAppSettings = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				settings: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<{
		appId: string;
		appType: string;
		summary: string;
		schema: Record<string, unknown>;
		settings: Record<string, unknown>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/settings`;
		return this.request<{
			appId: string;
			appType: string;
			summary: string;
			schema: Record<string, unknown>;
			settings: Record<string, unknown>;
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * Get a project app by ID
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}
	 */
	getProjectApp = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List soft-deleted apps in a project's trash, restorable or permanently deletable
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/trash
	 */
	listDeletedProjectApps = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			appType,
			isActive,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/trash`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			appType,
			isActive,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List a project's apps
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps
	 */
	listProjectApps = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			appType,
			isActive,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			appType,
			isActive,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Branding API methods
 */
class ProjectBrandingResource extends BaseResource {
	/**
	 * Get a branding profile
	 * @method GET /organizations/{organizationId}/projects/{projectId}/brandings/{brandingId}
	 */
	getProjectBranding = async (
		{
			organizationId,
			projectId,
			brandingId,
		}: { organizationId: string; projectId: string; brandingId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/brandings/${encodeURIComponent(String(brandingId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List branding profiles
	 * @method GET /organizations/{organizationId}/projects/{projectId}/brandings
	 */
	listProjectBrandings = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdBy,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/brandings`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdBy,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Domains API methods
 */
class ProjectDomainsResource extends BaseResource {
	/**
	 * Get a domain's DNS records, checked
	 * @method GET /organizations/{organizationId}/projects/{projectId}/domains/{domainId}/verification
	 */
	getDomainVerificationInstructions = async (
		{
			organizationId,
			projectId,
			domainId,
		}: { organizationId: string; projectId: string; domainId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/domains/${encodeURIComponent(String(domainId))}/verification`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List project domains
	 * @method GET /organizations/{organizationId}/projects/{projectId}/domains
	 */
	listProjectDomains = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			appId,
			appType,
			hostname,
			isGenerated,
			isPrimary,
			isVerified,
			verificationStatus,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/domains`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			appId,
			appType,
			hostname,
			isGenerated,
			isPrimary,
			isVerified,
			verificationStatus,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Files API methods
 */
class ProjectFilesResource extends BaseResource {
	/**
	 * Fix a conflict's files to one answer
	 * @method POST /organizations/{organizationId}/projects/{projectId}/files/conflicts/{conflictId}/fix
	 */
	fixFileConflict = async (
		{
			organizationId,
			projectId,
			conflictId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			conflictId: string;
			data: {
				claimId: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/conflicts/${encodeURIComponent(String(conflictId))}/fix`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Restore an item from the file trash
	 * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}/restore
	 */
	restoreFileTrashItem = async (
		{
			organizationId,
			projectId,
			itemId,
		}: { organizationId: string; projectId: string; itemId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/${encodeURIComponent(String(itemId))}/restore`;
		return this.request<{
			success: boolean;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * List places where a file is referenced
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/references
	 */
	listFileReferences = async (
		{
			organizationId,
			projectId,
			fileId,
			page,
			pageSize,
			lite,
			sort,
			search,
			type,
			id,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/references`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			type,
			id,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Replace a file's content
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/files/{fileId}/content
	 */
	replaceFileContent = async (
		{
			organizationId,
			projectId,
			fileId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			fileId: string;
			data: {
				content?: string;
				base64Content?: string;
				description?: string;
			};
		},
		call?: CallOptions,
	): Promise<{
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
		compressionStatus?:
			| "pending"
			| "processing"
			| "complete"
			| "failed"
			| null;
		referenceCount?: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/content`;
		return this.request<{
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
			compressionStatus?:
				| "pending"
				| "processing"
				| "complete"
				| "failed"
				| null;
			referenceCount?: number;
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * Save files from urls
	 * @method POST /organizations/{organizationId}/projects/{projectId}/files/save-from-urls
	 */
	saveFilesFromUrls = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
		results: Array<{
			ok: unknown;
			file?: unknown;
			error?: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/save-from-urls`;
		return this.request<{
			results: Array<{
				ok: unknown;
				file?: unknown;
				error?: unknown;
			}>;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Permanently delete a file trash item
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}
	 */
	permanentDeleteFileTrashItem = async (
		{
			organizationId,
			projectId,
			itemId,
		}: { organizationId: string; projectId: string; itemId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/${encodeURIComponent(String(itemId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Read a file's content inline
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/open
	 */
	openFile = async (
		{
			organizationId,
			projectId,
			fileId,
		}: { organizationId: string; projectId: string; fileId: string },
		call?: CallOptions,
	): Promise<{
		id: string;
		filename: string;
		mimeType: string;
		sizeBytes: number;
		content?: string;
		base64Content?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/open`;
		return this.request<{
			id: string;
			filename: string;
			mimeType: string;
			sizeBytes: number;
			content?: string;
			base64Content?: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Empty the file trash
	 * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/empty
	 */
	emptyFileTrash = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				olderThanDays?: number;
			};
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		deletedFiles: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/empty`;
		return this.request<{
			success: boolean;
			deletedFiles: number;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * List where the documents disagree
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/conflicts
	 */
	listFileConflicts = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/conflicts`;
		const params = this.cleanParams({ page, pageSize, lite, sort, search });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a file's metadata
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}
	 */
	getFile = async (
		{
			organizationId,
			projectId,
			fileId,
		}: { organizationId: string; projectId: string; fileId: string },
		call?: CallOptions,
	): Promise<{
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
		compressionStatus?:
			| "pending"
			| "processing"
			| "complete"
			| "failed"
			| null;
		referenceCount?: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
		return this.request<{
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
			compressionStatus?:
				| "pending"
				| "processing"
				| "complete"
				| "failed"
				| null;
			referenceCount?: number;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete a file
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/{fileId}
	 */
	deleteFile = async (
		{
			organizationId,
			projectId,
			fileId,
		}: { organizationId: string; projectId: string; fileId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a file's metadata or privacy
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/files/{fileId}
	 */
	updateFile = async (
		{
			organizationId,
			projectId,
			fileId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			fileId: string;
			data: {
				altText?: string;
				caption?: string;
				title?: string;
				isPublic?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<{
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
		compressionStatus?:
			| "pending"
			| "processing"
			| "complete"
			| "failed"
			| null;
		referenceCount?: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
		return this.request<{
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
			compressionStatus?:
				| "pending"
				| "processing"
				| "complete"
				| "failed"
				| null;
			referenceCount?: number;
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * Search files by meaning
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/search
	 */
	searchFiles = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			mimeType,
			similarity,
			filename,
			query,
			limit,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/search`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			mimeType,
			similarity,
			filename,
			query,
			limit,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List the file trash
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files/trash
	 */
	listFileTrash = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			mimeType,
			deletedBy,
			deletedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			mimeType,
			deletedBy,
			deletedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Save a file from text or image content
	 * @method POST /organizations/{organizationId}/projects/{projectId}/files/save
	 */
	saveFile = async (
		{
			organizationId,
			projectId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
		compressionStatus?:
			| "pending"
			| "processing"
			| "complete"
			| "failed"
			| null;
		referenceCount?: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/save`;
		return this.request<{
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
			compressionStatus?:
				| "pending"
				| "processing"
				| "complete"
				| "failed"
				| null;
			referenceCount?: number;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * List a project's files
	 * @method GET /organizations/{organizationId}/projects/{projectId}/files
	 */
	listFiles = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			isPublic,
			mimeType,
			inUse,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			isPublic,
			mimeType,
			inUse,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Foundation API methods
 */
class ProjectFoundationResource extends BaseResource {
	/**
	 * Remove a document from a foundation tenet
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/foundation/{item}/{fileId}
	 */
	unlinkProjectFoundation = async (
		{
			organizationId,
			projectId,
			item,
			fileId,
		}: {
			organizationId: string;
			projectId: string;
			item: string;
			fileId: string;
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation/${encodeURIComponent(String(item))}/${encodeURIComponent(String(fileId))}`;
		return this.request<unknown>(endpoint, {
			method: "DELETE",
			timeout: call?.timeout,
		});
	};

	/**
	 * List a document under a foundation tenet
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/foundation/{item}
	 */
	linkProjectFoundation = async (
		{
			organizationId,
			projectId,
			item,
			data,
		}: {
			organizationId: string;
			projectId: string;
			item: string;
			data: {
				fileId: string;
				keep?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation/${encodeURIComponent(String(item))}`;
		return this.request<{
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
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * Read a project's foundation
	 * @method GET /organizations/{organizationId}/projects/{projectId}/foundation
	 */
	getProjectFoundation = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		items: Array<{
			item: unknown;
			question: unknown;
			documents: unknown;
		}>;
		unwritten: Array<unknown>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation`;
		return this.request<{
			items: Array<{
				item: unknown;
				question: unknown;
				documents: unknown;
			}>;
			unwritten: Array<unknown>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};
}

/**
 * Project Legal Documents API methods
 */
class ProjectLegalDocumentsResource extends BaseResource {
	/**
	 * Publish a draft project legal document
	 * @method POST /organizations/{organizationId}/projects/{projectId}/legal/{documentId}/publish
	 */
	publishProjectLegalDocument = async (
		{
			organizationId,
			projectId,
			documentId,
		}: { organizationId: string; projectId: string; documentId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}/publish`;
		return this.request<{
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
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Get a project legal document by ID
	 * @method GET /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
	 */
	getProjectLegalDocument = async (
		{
			organizationId,
			projectId,
			documentId,
		}: { organizationId: string; projectId: string; documentId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Update a draft project legal document
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
	 */
	updateProjectLegalDocument = async (
		{
			organizationId,
			projectId,
			documentId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			documentId: string;
			data: {
				content?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List project legal documents
	 * @method GET /organizations/{organizationId}/projects/{projectId}/legal
	 */
	listProjectLegalDocuments = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			type,
			status,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			type?: string;
			status?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			type,
			status,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a new draft project legal document
	 * @method POST /organizations/{organizationId}/projects/{projectId}/legal
	 */
	createProjectLegalDocument = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				type: unknown;
				content?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};
}

/**
 * Project Members API methods
 */
class ProjectMembersResource extends BaseResource {
	/**
	 * Get a project member by ID
	 * @method GET /organizations/{organizationId}/projects/{projectId}/members/{memberId}
	 */
	getProjectMember = async (
		{
			organizationId,
			projectId,
			memberId,
		}: { organizationId: string; projectId: string; memberId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/members/${encodeURIComponent(String(memberId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List project members
	 * @method GET /organizations/{organizationId}/projects/{projectId}/members
	 */
	listProjectMembers = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			title,
			userId,
			joinedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/members`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			role,
			title,
			userId,
			joinedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Redirects API methods
 */
class ProjectRedirectsResource extends BaseResource {
	/**
	 * Get a project redirect
	 * @method GET /organizations/{organizationId}/projects/{projectId}/redirects/{redirectId}
	 */
	getProjectRedirect = async (
		{
			organizationId,
			projectId,
			redirectId,
		}: { organizationId: string; projectId: string; redirectId: string },
		call?: CallOptions,
	): Promise<{
		id: string;
		projectId: string;
		fromPath: string;
		toPath: string;
		status: number;
		source: "auto" | "manual";
		createdAt: string;
		updatedAt: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/redirects/${encodeURIComponent(String(redirectId))}`;
		return this.request<{
			id: string;
			projectId: string;
			fromPath: string;
			toPath: string;
			status: number;
			source: "auto" | "manual";
			createdAt: string;
			updatedAt: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List project redirects
	 * @method GET /organizations/{organizationId}/projects/{projectId}/redirects
	 */
	listProjectRedirects = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			source,
			status,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/redirects`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			source,
			status,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Trash API methods
 */
class ProjectTrashResource extends BaseResource {
	/**
	 * Restore a trash batch
	 * @method POST /organizations/{organizationId}/projects/{projectId}/trash/batches/{batchId}/restore
	 */
	restoreProjectTrashBatch = async (
		{
			organizationId,
			projectId,
			batchId,
		}: { organizationId: string; projectId: string; batchId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		restoredCount: number;
		restored: Array<{
			trashId: unknown;
			entityType: unknown;
			entityId: unknown;
			appId: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/batches/${encodeURIComponent(String(batchId))}/restore`;
		return this.request<{
			success: boolean;
			restoredCount: number;
			restored: Array<{
				trashId: unknown;
				entityType: unknown;
				entityId: unknown;
				appId: unknown;
			}>;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Restore a project trash item
	 * @method POST /organizations/{organizationId}/projects/{projectId}/trash/{trashId}/restore
	 */
	restoreProjectTrashItem = async (
		{
			organizationId,
			projectId,
			trashId,
		}: { organizationId: string; projectId: string; trashId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		entityType: string;
		entityId: string;
		appId: string | null;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}/restore`;
		return this.request<{
			success: boolean;
			entityType: string;
			entityId: string;
			appId: string | null;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Get a project trash item
	 * @method GET /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
	 */
	getProjectTrashItem = async (
		{
			organizationId,
			projectId,
			trashId,
		}: { organizationId: string; projectId: string; trashId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Permanently delete a project trash item
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
	 */
	permanentDeleteProjectTrashItem = async (
		{
			organizationId,
			projectId,
			trashId,
		}: { organizationId: string; projectId: string; trashId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List the project trash
	 * @method GET /organizations/{organizationId}/projects/{projectId}/trash
	 */
	listProjectTrash = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			entityType,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			entityType?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			entityType,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Empty the project trash
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash
	 */
	emptyProjectTrash = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		deletedCount: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash`;
		return this.request<{
			deletedCount: number;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};
}

/**
 * Project Vars API methods
 */
class ProjectVarsResource extends BaseResource {
	/**
	 * Read a variable
	 * @method GET /organizations/{organizationId}/projects/{projectId}/vars/{varId}
	 */
	getProjectVar = async (
		{
			organizationId,
			projectId,
			varId,
		}: { organizationId: string; projectId: string; varId: string },
		call?: CallOptions,
	): Promise<{
		id: string;
		projectId: string;
		name: string;
		value: string;
		type: unknown;
		createdAt: string;
		updatedAt: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
		return this.request<{
			id: string;
			projectId: string;
			name: string;
			value: string;
			type: unknown;
			createdAt: string;
			updatedAt: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Change a variable
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/vars/{varId}
	 */
	updateProjectVar = async (
		{
			organizationId,
			projectId,
			varId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			varId: string;
			data: {
				value: string;
				type?: unknown;
			};
		},
		call?: CallOptions,
	): Promise<{
		id: string;
		projectId: string;
		name: string;
		value: string;
		type: unknown;
		createdAt: string;
		updatedAt: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
		return this.request<{
			id: string;
			projectId: string;
			name: string;
			value: string;
			type: unknown;
			createdAt: string;
			updatedAt: string;
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * Remove a variable
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/vars/{varId}
	 */
	deleteProjectVar = async (
		{
			organizationId,
			projectId,
			varId,
		}: { organizationId: string; projectId: string; varId: string },
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
		return this.request<unknown>(endpoint, {
			method: "DELETE",
			timeout: call?.timeout,
		});
	};

	/**
	 * List a project's variables
	 * @method GET /organizations/{organizationId}/projects/{projectId}/vars
	 */
	listProjectVars = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			name?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Define a variable
	 * @method POST /organizations/{organizationId}/projects/{projectId}/vars
	 */
	createProjectVar = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				name: string;
				value: string;
				type?: unknown;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};
}

/**
 * Project Well-Known Files API methods
 */
class ProjectWellKnownFilesResource extends BaseResource {
	/**
	 * Get a project well-known file
	 * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files/{wellKnownFileId}
	 */
	getProjectWellKnownFile = async (
		{
			organizationId,
			projectId,
			wellKnownFileId,
		}: { organizationId: string; projectId: string; wellKnownFileId: string },
		call?: CallOptions,
	): Promise<{
		id: string;
		projectId: string;
		name: string;
		content: string;
		contentType: string;
		createdAt: string;
		updatedAt: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/well-known-files/${encodeURIComponent(String(wellKnownFileId))}`;
		return this.request<{
			id: string;
			projectId: string;
			name: string;
			content: string;
			contentType: string;
			createdAt: string;
			updatedAt: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List project well-known files
	 * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files
	 */
	listProjectWellKnownFiles = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			createdAt,
			updatedAt,
		}: {
			organizationId: string;
			projectId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			createdAt?: string;
			updatedAt?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/well-known-files`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Project Workflows API methods
 */
class ProjectWorkflowsResource extends BaseResource {
	/**
	 * Get a workflow run
	 * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
	 */
	getWorkflowRun = async (
		{
			organizationId,
			projectId,
			runId,
		}: { organizationId: string; projectId: string; runId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs/${encodeURIComponent(String(runId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Dismiss a workflow run
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
	 */
	dismissWorkflowRun = async (
		{
			organizationId,
			projectId,
			runId,
		}: { organizationId: string; projectId: string; runId: string },
		call?: CallOptions,
	): Promise<{
		success: boolean;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs/${encodeURIComponent(String(runId))}`;
		return this.request<{
			success: boolean;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List workflow runs
	 * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs
	 */
	listWorkflowRuns = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			type,
			createdAt,
			startedAt,
			completedAt,
			includeDismissed,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			type,
			createdAt,
			startedAt,
			completedAt,
			includeDismissed,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Start a workflow run
	 * @method POST /organizations/{organizationId}/projects/{projectId}/workflows/runs
	 */
	createWorkflowRun = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				type: string;
				title?: string;
				input?: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Dismiss every finished workflow run
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs
	 */
	dismissFinishedWorkflowRuns = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		dismissed: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs`;
		return this.request<{
			dismissed: number;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};
}

/**
 * Projects API methods
 */
class ProjectsResource extends BaseResource {
	/**
	 * Apply Mind cleanup to finished work
	 * @method POST /organizations/{organizationId}/projects/{projectId}/mind/cleanup
	 */
	cleanUpMind = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
		archived: number;
		deleted: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/cleanup`;
		return this.request<{
			archived: number;
			deleted: number;
		}>(endpoint, { method: "POST", timeout: call?.timeout });
	};

	/**
	 * Get a project by slug
	 * @method GET /organizations/{organizationId}/projects/by-slug/{projectSlug}
	 */
	getProjectBySlug = async (
		{
			organizationId,
			projectSlug,
		}: { organizationId: string; projectSlug: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/by-slug/${encodeURIComponent(String(projectSlug))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Search project knowledge
	 * @method GET /organizations/{organizationId}/projects/{projectId}/search
	 */
	searchSources = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			sourceType,
			sourceId,
			similarity,
			query,
			limit,
			sourceTypes,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/search`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			sourceType,
			sourceId,
			similarity,
			query,
			limit,
			sourceTypes,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * List published content paths
	 * @method GET /organizations/{organizationId}/projects/{projectId}/urls
	 */
	listProjectUrls = async (
		{
			organizationId,
			projectId,
			page,
			pageSize,
			lite,
			sort,
			search,
			app,
			type,
			id,
			path,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/urls`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			app,
			type,
			id,
			path,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a project
	 * @method GET /organizations/{organizationId}/projects/{projectId}
	 */
	getProject = async (
		{
			organizationId,
			projectId,
		}: { organizationId: string; projectId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List projects
	 * @method GET /organizations/{organizationId}/projects
	 */
	listProjects = async (
		{
			organizationId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			slug,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Socials API methods
 */
class SocialsResource extends BaseResource {
	/**
	 * Forget a stranger's social account
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/engagement/forget
	 */
	forgetSocialEngagementAccount = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				account: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		forgotten: number;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/engagement/forget`;
		return this.request<{
			forgotten: number;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Publish a social post
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/{postId}/publish
	 */
	publishSocialPost = async (
		{
			organizationId,
			projectId,
			appId,
			postId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			postId: string;
			data: {
				publishTargetIds?: Array<string>;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}/publish`;
		return this.request<{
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
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Draft a social post from a brief
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/draft
	 */
	draftSocialPost = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/posts/draft`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Replace a publish target's credential
	 * @method PUT /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}/credentials
	 */
	replaceSocialPublishTargetCredentials = async (
		{
			organizationId,
			projectId,
			appId,
			targetId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			targetId: string;
			data: {
				credentials: Record<string, unknown>;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}/credentials`;
		return this.request<{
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
		}>(endpoint, { method: "PUT", data, timeout: call?.timeout });
	};

	/**
	 * Get a publish target
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
	 */
	getSocialPublishTarget = async (
		{
			organizationId,
			projectId,
			appId,
			targetId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			targetId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Update a publish target
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
	 */
	updateSocialPublishTarget = async (
		{
			organizationId,
			projectId,
			appId,
			targetId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			targetId: string;
			data: {
				label?: string;
				enabled?: boolean;
				voice?: string | null;
			};
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List publish targets
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets
	 */
	listSocialPublishTargets = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			platform,
			enabled,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			platform,
			enabled,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};
}

/**
 * Website API methods
 */
class WebsiteResource extends BaseResource {
	/**
	 * Ask search engines to recrawl content
	 * @method POST /organizations/{organizationId}/projects/{projectId}/content/search-index
	 */
	submitContentToSearchEngines = async (
		{
			organizationId,
			projectId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			data: {
				contentType:
					| "chat"
					| "developer_doc"
					| "developers_landing"
					| "email"
					| "email_header"
					| "email_footer"
					| "form"
					| "kb_article"
					| "kb_landing"
					| "social_post"
					| "website_page"
					| "website_landing"
					| "website_blog_page"
					| "website_not_found_page"
					| "website_sign_in"
					| "website_post"
					| "website_header"
					| "website_footer"
					| "website_layout"
					| "website_dialog"
					| "website_sidebar";
				contentId: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		submitted: boolean;
		reason?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/search-index`;
		return this.request<{
			submitted: boolean;
			reason?: string;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};

	/**
	 * Get the one seeded blog archive page
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
	 */
	getWebsiteBlogPage = async (
		{
			organizationId,
			projectId,
			appId,
			draftId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			draftId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/blog-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Update the website blog archive page's title, slug, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
	 */
	updateWebsiteBlogPageMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
			draftId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/blog-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, params, timeout: call?.timeout });
	};

	/**
	 * Get a site's cookie consent settings
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/consent
	 */
	getWebsiteConsentSettings = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/consent`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get one dialog with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
	 */
	getWebsiteDialog = async (
		{
			organizationId,
			projectId,
			appId,
			dialogId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			dialogId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs/${encodeURIComponent(String(dialogId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete dialog
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
	 */
	deleteWebsiteDialog = async (
		{
			organizationId,
			projectId,
			appId,
			dialogId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			dialogId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs/${encodeURIComponent(String(dialogId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List popup dialogs (modals, banners, slide-ins) in a site, A to Z by name
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
	 */
	listWebsiteDialogs = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a popup dialog, empty or holding its markup; nothing shows it until a link opens it
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
	 */
	createWebsiteDialog = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get a site's custom domain
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains/{domainId}
	 */
	getWebsiteCustomDomain = async (
		{
			organizationId,
			projectId,
			appId,
			domainId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			domainId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/domains/${encodeURIComponent(String(domainId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * List a site's custom domains
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains
	 */
	listWebsiteCustomDomains = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			isPrimary,
			isVerified,
			isGenerated,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/domains`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			isPrimary,
			isVerified,
			isGenerated,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get one website footer with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
	 */
	getWebsiteFooter = async (
		{
			organizationId,
			projectId,
			appId,
			footerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			footerId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete website footer
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
	 */
	deleteWebsiteFooter = async (
		{
			organizationId,
			projectId,
			appId,
			footerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			footerId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List a site's footers A to Z by name, each with its markup unless lite
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
	 */
	listWebsiteFooters = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a reusable website footer, empty or holding its markup
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
	 */
	createWebsiteFooter = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get one website header with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
	 */
	getWebsiteHeader = async (
		{
			organizationId,
			projectId,
			appId,
			headerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			headerId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete website header
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
	 */
	deleteWebsiteHeader = async (
		{
			organizationId,
			projectId,
			appId,
			headerId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			headerId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List a site's headers A to Z by name, each with its markup unless lite
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
	 */
	listWebsiteHeaders = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a reusable website header, empty or holding its markup
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
	 */
	createWebsiteHeader = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get the one seeded page at the site root
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
	 */
	getWebsiteLanding = async (
		{
			organizationId,
			projectId,
			appId,
			draftId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			draftId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/landing`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Update the website landing page's title, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
	 */
	updateWebsiteLandingMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
			draftId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/landing`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, params, timeout: call?.timeout });
	};

	/**
	 * Get one layout with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
	 */
	getWebsiteLayout = async (
		{
			organizationId,
			projectId,
			appId,
			layoutId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			layoutId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts/${encodeURIComponent(String(layoutId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete website layout
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
	 */
	deleteWebsiteLayout = async (
		{
			organizationId,
			projectId,
			appId,
			layoutId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			layoutId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts/${encodeURIComponent(String(layoutId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List page layouts available when creating a page, A to Z by name
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
	 */
	listWebsiteLayouts = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a layout, empty or holding its markup; pages set layoutId to wear it
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
	 */
	createWebsiteLayout = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
				forItems?: boolean;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get the one seeded not found page
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
	 */
	getWebsiteNotFoundPage = async (
		{
			organizationId,
			projectId,
			appId,
			draftId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			draftId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/not-found-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Update the website not-found page's title, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
	 */
	updateWebsiteNotFoundPageMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
			draftId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/not-found-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, params, timeout: call?.timeout });
	};

	/**
	 * Get one page with its markup, copy, page fields and shell
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
	 */
	getWebsitePage = async (
		{
			organizationId,
			projectId,
			appId,
			pageId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			pageId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete website page
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
	 */
	deleteWebsitePage = async (
		{
			organizationId,
			projectId,
			appId,
			pageId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			pageId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a website page's title, slug, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
	 */
	updateWebsitePageMeta = async (
		{
			organizationId,
			projectId,
			appId,
			pageId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List a site's pages with slug, live URL and publish status, A to Z by name
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
	 */
	listWebsitePages = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			isListed,
			layoutId,
			headerId,
			footerId,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			isListed,
			layoutId,
			headerId,
			footerId,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a page, empty or holding its markup; status defaults to published, live at once
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
	 */
	createWebsitePage = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get one blog post with its markup, copy, page fields and shell
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
	 */
	getWebsitePost = async (
		{
			organizationId,
			projectId,
			appId,
			postId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			postId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete blog post
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
	 */
	deleteWebsitePost = async (
		{
			organizationId,
			projectId,
			appId,
			postId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			postId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * Update a blog post's title, slug, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
	 */
	updateWebsitePostMeta = async (
		{
			organizationId,
			projectId,
			appId,
			postId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, timeout: call?.timeout });
	};

	/**
	 * List blog posts in a site, newest first, with author, tags and status
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
	 */
	listWebsitePosts = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			isListed,
			authorId,
			authorName,
			publishDate,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			status,
			slug,
			isListed,
			authorId,
			authorName,
			publishDate,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a blog post, empty or holding its markup; status defaults to draft
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
	 */
	createWebsitePost = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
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
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get one sidebar with its markup and copy
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
	 */
	getWebsiteSidebar = async (
		{
			organizationId,
			projectId,
			appId,
			sidebarId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			sidebarId: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars/${encodeURIComponent(String(sidebarId))}`;
		return this.request<{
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
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Delete website sidebar
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
	 */
	deleteWebsiteSidebar = async (
		{
			organizationId,
			projectId,
			appId,
			sidebarId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			sidebarId: string;
		},
		call?: CallOptions,
	): Promise<{
		success: boolean;
		message?: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars/${encodeURIComponent(String(sidebarId))}`;
		return this.request<{
			success: boolean;
			message?: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List a site's sidebars A to Z by name, each with its markup unless lite
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
	 */
	listWebsiteSidebars = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			name,
			createdAt,
			updatedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Create a reusable sidebar, empty or holding its markup
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
	 */
	createWebsiteSidebar = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				name: string;
				html?: string | null;
				locales?: Record<string, unknown> | null;
			};
		},
		call?: CallOptions,
	): Promise<unknown> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars`;
		return this.request<unknown>(endpoint, {
			method: "POST",
			data,
			timeout: call?.timeout,
		});
	};

	/**
	 * Get the one seeded sign-in page
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
	 */
	getWebsiteSignInPage = async (
		{
			organizationId,
			projectId,
			appId,
			draftId,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			draftId?: string;
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sign-in-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Update the website sign-in page's title, SEO, excerpt, tags, images and shell
	 * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
	 */
	updateWebsiteSignInPageMeta = async (
		{
			organizationId,
			projectId,
			appId,
			data,
			draftId,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sign-in-page`;
		const params = this.cleanParams({ draftId });
		return this.request<{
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
		}>(endpoint, { method: "PATCH", data, params, timeout: call?.timeout });
	};

	/**
	 * List a site's tags
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tags
	 */
	listWebsiteTags = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			tag,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			page?: string;
			pageSize?: string;
			lite?: string;
			sort?: string;
			search?: string;
			tag?: string;
		},
		call?: CallOptions,
	): Promise<{
		data: Array<string>;
		meta: {
			total: number;
			page: number;
			pageSize: number;
			pageCount: number;
		};
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/tags`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			tag,
		});
		return this.request<{
			data: Array<string>;
			meta: {
				total: number;
				page: number;
				pageSize: number;
				pageCount: number;
			};
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Get a site's tracking settings
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tracking
	 */
	getWebsiteTrackingSettings = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		id: string;
		appId: string;
		googleTagManagerId?: string | null;
		createdAt: string;
		updatedAt: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/tracking`;
		return this.request<{
			id: string;
			appId: string;
			googleTagManagerId?: string | null;
			createdAt: string;
			updatedAt: string;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get existing page slugs and each page's layout, to avoid duplicate slugs
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/urls
	 */
	getWebsiteUrls = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		slugs: Array<string>;
		entries: Array<{
			slug: unknown;
			name: unknown;
			layoutId: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/urls`;
		return this.request<{
			slugs: Array<string>;
			entries: Array<{
				slug: unknown;
				name: unknown;
				layoutId: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get a site's Apple sign-in state
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/apple
	 */
	getWebsiteViewerApple = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		offered: boolean;
		available: boolean;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth/apple`;
		return this.request<{
			offered: boolean;
			available: boolean;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get a site's viewer sign-in settings
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth
	 */
	getWebsiteViewerAuth = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		enabled: boolean;
		tenantId: string | null;
		accessModel: "invite" | "capture" | "registration";
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth`;
		return this.request<{
			enabled: boolean;
			tenantId: string | null;
			accessModel: "invite" | "capture" | "registration";
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Get a site's viewer SSO providers
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/sso
	 */
	getWebsiteViewerSso = async (
		{
			organizationId,
			projectId,
			appId,
		}: { organizationId: string; projectId: string; appId: string },
		call?: CallOptions,
	): Promise<{
		providers: Array<{
			providerId: unknown;
			kind: unknown;
			displayName: unknown;
		}>;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth/sso`;
		return this.request<{
			providers: Array<{
				providerId: unknown;
				kind: unknown;
				displayName: unknown;
			}>;
		}>(endpoint, { method: "GET", timeout: call?.timeout });
	};

	/**
	 * Remove a website viewer
	 * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers/{uid}
	 */
	removeWebsiteViewer = async (
		{
			organizationId,
			projectId,
			appId,
			uid,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			uid: string;
		},
		call?: CallOptions,
	): Promise<{
		uid: string;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers/${encodeURIComponent(String(uid))}`;
		return this.request<{
			uid: string;
		}>(endpoint, { method: "DELETE", timeout: call?.timeout });
	};

	/**
	 * List website viewers
	 * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
	 */
	listWebsiteViewers = async (
		{
			organizationId,
			projectId,
			appId,
			page,
			pageSize,
			lite,
			sort,
			search,
			signedInAt,
			invitedAt,
		}: {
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
		},
		call?: CallOptions,
	): Promise<{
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
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers`;
		const params = this.cleanParams({
			page,
			pageSize,
			lite,
			sort,
			search,
			signedInAt,
			invitedAt,
		});
		return this.request<{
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
		}>(endpoint, { method: "GET", params, timeout: call?.timeout });
	};

	/**
	 * Invite a website viewer
	 * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
	 */
	inviteWebsiteViewer = async (
		{
			organizationId,
			projectId,
			appId,
			data,
		}: {
			organizationId: string;
			projectId: string;
			appId: string;
			data: {
				email: string;
			};
		},
		call?: CallOptions,
	): Promise<{
		email: string;
		personId: string;
		created: boolean;
		sent: boolean;
	}> => {
		const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers`;
		return this.request<{
			email: string;
			personId: string;
			created: boolean;
			sent: boolean;
		}>(endpoint, { method: "POST", data, timeout: call?.timeout });
	};
}

// ============================================================================
// Main Client
// ============================================================================

class GiantContextClient {
	private baseUrl: string;
	private timeout: number;
	private apiKey: string;
	private jwtToken: string | null = null;
	private tokenExpiresAt: number = 0;

	constructor(config: GiantContextConfig) {
		this.apiKey = config.apiKey;
		this.baseUrl = (config.baseUrl || "https://api.giantcontext.com").replace(
			/\/$/,
			"",
		);
		this.timeout = config.timeout || 30000;
	}

	// The timer runs until the body is read, so an answer that stalls part way is cut off too.
	private async send(
		url: string,
		init: RequestInit & { method: string },
		timeout: number,
	): Promise<unknown> {
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), timeout);

		try {
			const response = await fetch(url, {
				...init,
				signal: controller.signal,
				headers: {
					"Content-Type": "application/json",
					"x-source": "sdk",
					...(init.headers as Record<string, string>),
				},
			});

			if (!response.ok) {
				const body = await response.text();
				throw new GiantContextError(response.status, body);
			}

			if (response.status === 204) return undefined;
			return await response.json();
		} catch (error) {
			if (controller.signal.aborted) {
				throw new GiantContextTimeoutError(timeout, init.method, url);
			}
			throw error;
		} finally {
			clearTimeout(timeoutId);
		}
	}

	private async getToken(timeout: number): Promise<string> {
		if (this.jwtToken && Date.now() < this.tokenExpiresAt - 60000) {
			return this.jwtToken;
		}

		const data = (await this.send(
			`${this.baseUrl}/auth/token`,
			{
				method: "POST",
				body: JSON.stringify({ apiKey: this.apiKey }),
			},
			timeout,
		)) as {
			token: string;
			expiresAt: string;
		};
		this.jwtToken = data.token;
		this.tokenExpiresAt = new Date(data.expiresAt).getTime();

		return this.jwtToken;
	}

	async request<T>(url: string, options: RequestOptions): Promise<T> {
		const timeout = options.timeout ?? this.timeout;
		const token = await this.getToken(timeout);

		let path = `${this.baseUrl}${url}`;
		if (options.params) {
			const searchParams = new URLSearchParams();
			for (const [key, value] of Object.entries(options.params)) {
				if (value === undefined || value === null) continue;
				// A list goes as the key once per value, the one form the API reads as a list.
				for (const one of Array.isArray(value) ? value : [value]) {
					searchParams.append(key, String(one));
				}
			}
			const qs = searchParams.toString();
			if (qs) path += `?${qs}`;
		}

		return (await this.send(
			path,
			{
				method: options.method,
				headers: { Authorization: `Bearer ${token}` },
				body: options.data ? JSON.stringify(options.data) : undefined,
			},
			timeout,
		)) as T;
	}
}

// ============================================================================
// SDK Factory
// ============================================================================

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
export class GiantContext {
	private client: GiantContextClient;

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

	constructor(config: GiantContextConfig) {
		this.client = new GiantContextClient(config);
		this.apiKeys = new APIKeysResource(this.client);
		this.analytics = new AnalyticsResource(this.client);
		this.appMembers = new AppMembersResource(this.client);
		this.bugReports = new BugReportsResource(this.client);
		this.builder = new BuilderResource(this.client);
		this.crm = new CRMResource(this.client);
		this.chat = new ChatResource(this.client);
		this.collections = new CollectionsResource(this.client);
		this.contentVersions = new ContentVersionsResource(this.client);
		this.developers = new DevelopersResource(this.client);
		this.drafts = new DraftsResource(this.client);
		this.email = new EmailResource(this.client);
		this.featureRequests = new FeatureRequestsResource(this.client);
		this.forms = new FormsResource(this.client);
		this.health = new HealthResource(this.client);
		this.ideas = new IdeasResource(this.client);
		this.invitations = new InvitationsResource(this.client);
		this.kb = new KBResource(this.client);
		this.me = new MeResource(this.client);
		this.organizationMembers = new OrganizationMembersResource(this.client);
		this.organizations = new OrganizationsResource(this.client);
		this.people = new PeopleResource(this.client);
		this.plans = new PlansResource(this.client);
		this.projectApps = new ProjectAppsResource(this.client);
		this.projectBranding = new ProjectBrandingResource(this.client);
		this.projectDomains = new ProjectDomainsResource(this.client);
		this.projectFiles = new ProjectFilesResource(this.client);
		this.projectFoundation = new ProjectFoundationResource(this.client);
		this.projectLegalDocuments = new ProjectLegalDocumentsResource(
			this.client,
		);
		this.projectMembers = new ProjectMembersResource(this.client);
		this.projectRedirects = new ProjectRedirectsResource(this.client);
		this.projectTrash = new ProjectTrashResource(this.client);
		this.projectVars = new ProjectVarsResource(this.client);
		this.projectWellKnownFiles = new ProjectWellKnownFilesResource(
			this.client,
		);
		this.projectWorkflows = new ProjectWorkflowsResource(this.client);
		this.projects = new ProjectsResource(this.client);
		this.socials = new SocialsResource(this.client);
		this.website = new WebsiteResource(this.client);
	}
}

/**
 * Create a GiantContext SDK instance
 */
export const createGiantContext = (
	config: GiantContextConfig,
): GiantContext => {
	return new GiantContext(config);
};

export default createGiantContext;
