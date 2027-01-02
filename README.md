# GiantContext TypeScript SDK

Official TypeScript SDK for the [Giant Context](https://giantcontext.com) API -- an autonomous marketing platform.

[![npm version](https://img.shields.io/npm/v/@giantcontext/sdk-typescript.svg)](https://www.npmjs.com/package/@giantcontext/sdk-typescript)

| Resource | Link |
|---|---|
| npm | [npmjs.com/package/@giantcontext/sdk-typescript](https://www.npmjs.com/package/@giantcontext/sdk-typescript) |
| GitHub | [github.com/giantcontext/sdk-typescript](https://github.com/giantcontext/sdk-typescript) |
| Python SDK | [pypi.org/project/giantcontext](https://pypi.org/project/giantcontext/) |
| Python GitHub | [github.com/giantcontext/sdk-python](https://github.com/giantcontext/sdk-python) |
| Developer Portal | [giantcontext.com/en/developers](https://giantcontext.com/en/developers) |
| Platform | [giantcontext.com](https://giantcontext.com) |

## Installation

```bash
npm install @giantcontext/sdk-typescript
# or
pnpm add @giantcontext/sdk-typescript
# or
yarn add @giantcontext/sdk-typescript
```


## Usage

```typescript
import { createGiantContext } from "@giantcontext/sdk-typescript";

const gc = createGiantContext({
	apiKey: process.env.GIANTCONTEXT_API_KEY!,
});

// Your organizations
const { data: orgs } = await gc.me.listMyOrganizations({});
const org = orgs[0];

// The organization's projects
const { data: projects } = await gc.projects.listProjects({
	organizationId: String(org.id),
});
const project = projects[0];

// The project's website app
const { data: apps } = await gc.projectApps.listProjectApps({
	organizationId: String(org.id),
	projectId: project.id,
	appType: "website",
});
const websiteApp = apps[0];

// Its pages
const { data: pages, meta } = await gc.website.listWebsitePages({
	organizationId: String(org.id),
	projectId: project.id,
	appId: websiteApp.id,
});

console.log(`Found ${meta.total} pages`);
for (const page of pages) {
	console.log(`  ${page.name} - ${page.slug}`);
}
```

## Authentication

The SDK signs in with an API key that starts with `gct_`. Create one in the Giant Context console under **API keys** in your account menu, or on an organization's service account.

```typescript
const gc = createGiantContext({
	apiKey: process.env.GIANTCONTEXT_API_KEY!,
});
```

**How it works:** the key is never sent to a resource endpoint. On the first request the SDK trades it at `POST /auth/token` for a short-lived token, sends that token as `Authorization: Bearer <token>` on every request, and trades again 60 seconds before it expires. You never handle the token yourself.

The same exchange with curl:

```bash
TOKEN=$(curl -s -X POST "https://api.giantcontext.com/auth/token" \
  -H "Content-Type: application/json" \
  -d "{\"apiKey\": \"$GIANTCONTEXT_API_KEY\"}" | jq -r .token)

curl "https://api.giantcontext.com/me" -H "Authorization: Bearer $TOKEN"
```

## Core Concepts

Giant Context organizes content in a hierarchy:

```
Organization (my-company)
└── Project (marketing-site)
    ├── People (the project's contacts)
    ├── Website App
    │   ├── Pages
    │   ├── Posts (blog)
    │   ├── Layouts
    │   ├── Headers
    │   ├── Footers
    │   ├── Sidebars
    │   └── Dialogs
    ├── Email App
    │   ├── Emails (each carries a natural-language trigger description)
    │   ├── Sends (the delivery timeline Mind plans per contact)
    │   ├── Headers
    │   └── Footers
    ├── CRM App
    │   ├── Companies
    │   └── Activities
    ├── Forms App
    │   ├── Forms
    │   └── Submissions
    ├── Knowledge Base App
    │   ├── Articles
    │   └── Categories
    └── Chat App
        └── Conversations
```

**Key entities:**

- **Organizations** -- Top-level workspace. Like a GitHub org, this is your team or company.
- **Projects** -- Within an org. Contains all content, apps, files, and branding for a single site or product.
- **Apps** -- Within a project. Each app type (Website, Email, CRM, Forms, Knowledge Base, Chat) is a separate app instance with its own content.
- **People** -- The project's contacts, shared by every app. CRM companies and activities, email sends and chat conversations all point at a person.
- **Files** -- Media library shared across all apps in a project. Supports search and image variants.
- **Branding** -- Design tokens (colors, fonts, logos) applied to apps within a project.
- **Ideas** -- AI-generated content suggestions from Mind (the built-in AI). Review, approve, or dismiss.
- **Drafts** -- AI-generated content with a review workflow: `pending` > `ready` > `accepted` or `rejected`.

## Working with Organizations and Projects

### List your organizations

```typescript
const { data: orgs } = await gc.me.listMyOrganizations({});
// data: [{ id: "d3f1a2b4-...", name: "My Company", slug: "my-company", ... }]
```

### Get an organization by slug

```typescript
const org = await gc.organizations.getOrganizationBySlug({
	slug: "my-company",
});
// { id: "d3f1a2b4-...", name: "My Company", slug: "my-company", ... }
```

### List projects

```typescript
const { data: projects, meta } = await gc.projects.listProjects({
	organizationId: org.id,
});
// data: [{ id: "...", name: "Marketing Site", slug: "marketing-site", ... }]
// meta: { total: 3, page: 1, pageSize: 25, pageCount: 1 }
```

### Get a project by slug

```typescript
const project = await gc.projects.getProjectBySlug({
	organizationId: org.id,
	projectSlug: "marketing-site",
});
// { id: "...", name: "Marketing Site", defaultLocale: "en", enabledLocales: ["en"], ... }
```

### Discover apps in a project

Every project contains one or more apps. Use `listProjectApps` to discover them, and `appType` to find the one you need:

```typescript
const { data: apps } = await gc.projectApps.listProjectApps({
	organizationId: org.id,
	projectId: project.id,
});

const websiteApp = apps.find((app) => app.appType === "website");
const emailApp = apps.find((app) => app.appType === "email");
const crmApp = apps.find((app) => app.appType === "crm");
const formsApp = apps.find((app) => app.appType === "forms");
const kbApp = apps.find((app) => app.appType === "kb");
const chatApp = apps.find((app) => app.appType === "chat");
```

Or look up an app directly by slug:

```typescript
const app = await gc.projectApps.getProjectAppBySlug({
	organizationId: org.id,
	projectId: project.id,
	appSlug: "main-website",
});
```

## Working with Website Content

All website methods require `organizationId`, `projectId`, and `appId`. Get these from the org/project/app discovery pattern above.

### List pages

```typescript
const { data: pages, meta } = await gc.website.listWebsitePages({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});

for (const page of pages) {
	console.log(`${page.name} (${page.slug})`);
}
```

### Get a single page

```typescript
const page = await gc.website.getWebsitePage({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
	pageId: "a1b2c3d4-5678-9abc-def0-1234567890ab",
});
// { id: "...", name: "About Us", slug: "about-us", html: "...", ... }
```

### List blog posts

```typescript
const { data: posts } = await gc.website.listWebsitePosts({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
	search: "product launch", // optional: filter by keyword
});
```

### Get a single blog post

```typescript
const post = await gc.website.getWebsitePost({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
	postId: "b2c3d4e5-6789-abcd-ef01-234567890abc",
});
```

### Layouts, headers, footers, sidebars

```typescript
// Layouts
const { data: layouts } = await gc.website.listWebsiteLayouts({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});

// Headers
const { data: headers } = await gc.website.listWebsiteHeaders({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});

// Footers
const { data: footers } = await gc.website.listWebsiteFooters({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});

// Sidebars
const { data: sidebars } = await gc.website.listWebsiteSidebars({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});
```

### Dialogs (modals/popups)

```typescript
const { data: dialogs } = await gc.website.listWebsiteDialogs({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});
```

### Tags and URLs

```typescript
// Every tag used on the website's posts
const { data: tags } = await gc.website.listWebsiteTags({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});

// Every page address (useful for sitemaps)
const { slugs, entries } = await gc.website.getWebsiteUrls({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
});
```

### Using `lite` mode

Every list method accepts `lite`. When set to `"true"`, responses omit heavy fields like full content bodies, returning only metadata. Use this for listing/browsing UI:

```typescript
const { data: pages } = await gc.website.listWebsitePages({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
	lite: "true", // lighter response, no full content bodies
});
```

## Working with People

People are the project's contacts. Every app shares them.

```typescript
// List people (with pagination and search)
const { data: people, meta } = await gc.people.listPeople({
	organizationId: org.id,
	projectId: project.id,
	page: "1",
	pageSize: "50",
	search: "jane",
});

// Get one person
const person = await gc.people.getPerson({
	organizationId: org.id,
	projectId: project.id,
	personId: people[0].id,
});

// Find a person by email
const jane = await gc.people.getPersonByEmail({
	organizationId: org.id,
	projectId: project.id,
	email: "jane@example.com",
});

// Everything that happened to a person, newest first
const { data: timeline } = await gc.people.listPersonTimeline({
	organizationId: org.id,
	projectId: project.id,
	personId: person.id,
});
```

## Working with Email

There are no campaigns. Each email carries a natural-language trigger description ("send 48h after signup if onboarding isn't finished"), and Mind decides what to send, when, per contact. The sends timeline is the record of what it planned and delivered.

```typescript
// List emails
const { data: emails } = await gc.email.listEmails({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
});

// Get a specific email
const email = await gc.email.getEmail({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
	emailId: "c3d4e5f6-7890-abcd-ef01-34567890abcd",
});

// List sends (past + planned deliveries across the app)
const { data: sends } = await gc.email.listEmailSends({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
});

// A contact's full email timeline (what Mind sent and has planned)
const { entries } = await gc.email.getContactEmailTimeline({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
	contactId: person.id,
});

// Email headers and footers
const { data: emailHeaders } = await gc.email.listEmailHeaders({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
});

const { data: emailFooters } = await gc.email.listEmailFooters({
	organizationId: org.id,
	projectId: project.id,
	appId: emailApp.id,
});
```

## Working with CRM

The CRM app holds companies and the activities logged against them. Its contacts are the project's people.

```typescript
// List companies
const { data: companies } = await gc.crm.listCrmCompanies({
	organizationId: org.id,
	projectId: project.id,
	appId: crmApp.id,
});

// The people who work at a company
const { data: companyContacts } = await gc.crm.listCrmCompanyContacts({
	organizationId: org.id,
	projectId: project.id,
	appId: crmApp.id,
	companyId: companies[0].id,
});

// List activities (calls, emails, meetings, tasks, notes)
const { data: activities } = await gc.crm.listCrmActivities({
	organizationId: org.id,
	projectId: project.id,
	appId: crmApp.id,
});

// The activities of one contact
const { data: contactActivities } = await gc.crm.listCrmActivities({
	organizationId: org.id,
	projectId: project.id,
	appId: crmApp.id,
	contactId: person.id,
});
```

## Working with Forms

```typescript
// List forms
const { data: forms } = await gc.forms.listForms({
	organizationId: org.id,
	projectId: project.id,
	appId: formsApp.id,
});

// Get a specific form
const form = await gc.forms.getForm({
	organizationId: org.id,
	projectId: project.id,
	appId: formsApp.id,
	formId: forms[0].id,
});

// List submissions for a form
const { data: submissions } = await gc.forms.listFormSubmissions({
	organizationId: org.id,
	projectId: project.id,
	appId: formsApp.id,
	formId: forms[0].id,
	page: "1",
	pageSize: "25",
});

// Get a single submission
const submission = await gc.forms.getFormSubmission({
	organizationId: org.id,
	projectId: project.id,
	appId: formsApp.id,
	formId: forms[0].id,
	submissionId: submissions[0].id,
});
```

## Working with Knowledge Base

```typescript
// List categories
const { data: categories } = await gc.kb.listKbCategories({
	organizationId: org.id,
	projectId: project.id,
	appId: kbApp.id,
});

// List articles (optionally filter by category or status)
const { data: articles } = await gc.kb.listKbArticles({
	organizationId: org.id,
	projectId: project.id,
	appId: kbApp.id,
	categoryId: categories[0]?.id,
	status: "published",
});

// Get a single article
const article = await gc.kb.getKbArticle({
	organizationId: org.id,
	projectId: project.id,
	appId: kbApp.id,
	articleId: articles[0].id,
});
```

## Working with Chat

```typescript
// List conversations
const { data: conversations } = await gc.chat.listChatConversations({
	organizationId: org.id,
	projectId: project.id,
	appId: chatApp.id,
});

// Get a conversation with its latest messages
const conversation = await gc.chat.getChatConversation({
	organizationId: org.id,
	projectId: project.id,
	appId: chatApp.id,
	conversationId: conversations[0].id,
	limit: "50",
});
```

## Working with Files

Files are shared across all apps in a project. The files API lives on `gc.projectFiles`.

### List files

```typescript
const { data: files, meta } = await gc.projectFiles.listFiles({
	organizationId: org.id,
	projectId: project.id,
	page: "1",
	pageSize: "50",
});

for (const file of files) {
	console.log(`${file.filename} (${file.mimeType}, ${file.sizeBytes} bytes)`);
	console.log(`  URL: ${file.url}`);
}
```

### Get a single file

```typescript
const file = await gc.projectFiles.getFile({
	organizationId: org.id,
	projectId: project.id,
	fileId: "e5f6a7b8-9012-cdef-0123-567890abcdef",
});
// { id: "...", filename: "hero.jpg", url: "https://...", width: 1920, height: 1080, ... }
```

### Search files by content

```typescript
const { data: results } = await gc.projectFiles.searchFiles({
	organizationId: org.id,
	projectId: project.id,
	query: "product roadmap",
	limit: "10",
});
// data: [{ fileId: "...", filename: "roadmap.pdf", similarity: 0.87, matchingContent: "..." }]
```

### Save a file from text content

```typescript
const saved = await gc.projectFiles.saveFile({
	organizationId: org.id,
	projectId: project.id,
	data: {
		content: "# Meeting Notes\n\nDiscussed Q3 goals...",
		filename: "meeting-notes-2025-01.md",
		mimeType: "text/markdown",
		title: "Q3 Planning Meeting Notes",
	},
});
```

### Find where a file is used

```typescript
const { data: references } = await gc.projectFiles.listFileReferences({
	organizationId: org.id,
	projectId: project.id,
	fileId: file.id,
});
// data: [{ type: "page", id: "...", name: "About Us", projectId: "..." }]
```

## Working with Drafts

Drafts are AI-generated content that go through a review workflow. When you request content generation, it runs asynchronously. Poll the draft status until it completes.

### List drafts

```typescript
const { data: drafts } = await gc.drafts.listDrafts({
	organizationId: org.id,
	projectId: project.id,
});

for (const draft of drafts) {
	console.log(`${draft.name} [${draft.status}] - ${draft.contentType}`);
}
```

### Request an edit draft

```typescript
const result = await gc.drafts.generateEditDraft({
	organizationId: org.id,
	projectId: project.id,
	data: {
		contentType: "page",
		resourceId: "a1b2c3d4-5678-9abc-def0-1234567890ab",
		prompt: "Rewrite the hero section to focus on enterprise customers",
	},
});
// { draftId: "f6a7b8c9-...", status: "pending" }
```

### Poll for draft completion

```typescript
async function waitForDraft(organizationId: string, projectId: string, draftId: string) {
	while (true) {
		const draft = await gc.drafts.getDraft({
			organizationId,
			projectId,
			draftId,
		});

		if (draft.status === "ready") {
			console.log("Draft is ready for review");
			return draft;
		}
		if (draft.status === "failed") {
			throw new Error(`Draft failed: ${draft.errorMessage}`);
		}

		// Still processing, wait and retry
		await new Promise((resolve) => setTimeout(resolve, 3000));
	}
}

const draft = await waitForDraft(org.id, project.id, result.draftId);
console.log(`Quality score: ${draft.qualityScore}`);
console.log(`Items: ${draft.itemCount}`);
```

## Working with Ideas

Ideas are AI-generated content suggestions from Mind. They surface opportunities based on your existing content and knowledge base.

### List ideas

```typescript
const { data: ideas } = await gc.ideas.listIdeas({
	organizationId: org.id,
	projectId: project.id,
});

for (const idea of ideas) {
	console.log(`[${idea.priority}] ${idea.name}`);
	console.log(`  ${idea.description}`);
	console.log(`  Status: ${idea.status}`);
}
```

### Approve an idea

Approving an idea starts draft generation. You can optionally override the content type or provide a custom prompt:

```typescript
const approved = await gc.ideas.approveIdea({
	organizationId: org.id,
	projectId: project.id,
	ideaId: ideas[0].id,
	data: {
		contentType: "post",
		prompt: "Focus on a beginner audience",
	},
});
// approved.status === "approved"
// approved.draftId is set once generation starts
```

### Dismiss an idea

```typescript
const dismissed = await gc.ideas.dismissIdea({
	organizationId: org.id,
	projectId: project.id,
	ideaId: ideas[1].id,
	data: {
		reason: "Already covered in the FAQ page",
	},
});
```

## Working with Branding

```typescript
// List brandings for a project
const { data: brandings } = await gc.projectBranding.listProjectBrandings({
	organizationId: org.id,
	projectId: project.id,
});

// Get a specific branding (colors, fonts, logos)
const branding = await gc.projectBranding.getProjectBranding({
	organizationId: org.id,
	projectId: project.id,
	brandingId: brandings[0].id,
});
```

## Pagination

List methods return a page of `data` and a `meta` object:

```typescript
const { data, meta } = await gc.website.listWebsitePages({
	organizationId: org.id,
	projectId: project.id,
	appId: websiteApp.id,
	page: "1",
	pageSize: "25",
});

console.log(`Page ${meta.page} of ${meta.pageCount}`);
console.log(`${meta.total} total items`);
```

### Iterating through all pages

```typescript
async function getAllPages(organizationId: string, projectId: string, appId: string) {
	const allPages = [];
	let page = 1;

	while (true) {
		const { data, meta } = await gc.website.listWebsitePages({
			organizationId,
			projectId,
			appId,
			page: String(page),
			pageSize: "100",
		});

		allPages.push(...data);

		if (page >= meta.pageCount) break;
		page++;
	}

	return allPages;
}
```

## Error Handling

A response outside 2xx throws a `GiantContextError` carrying the status and the response body:

```typescript
import { GiantContextError } from "@giantcontext/sdk-typescript";

try {
	const project = await gc.projects.getProject({
		organizationId: org.id,
		projectId: "nonexistent-id",
	});
} catch (error) {
	if (error instanceof GiantContextError) {
		const body = JSON.parse(error.body);
		console.error("Status:", error.status); // 404
		console.error("Message:", body.message); // "Project not found"
		console.error("Code:", body.code); // "NOT_FOUND"
	} else {
		// Network error, timeout, etc.
		console.error("Request failed:", error);
	}
}
```

A call with no complete answer within its timeout throws a `GiantContextTimeoutError`. The request may still have reached the API, so before sending a create again, check whether the first one landed.

### Error codes

| Status | Code             | Description                                |
| ------ | ---------------- | ------------------------------------------ |
| 400    | `BAD_REQUEST`    | Invalid parameters or request body         |
| 401    | `UNAUTHORIZED`   | Invalid or expired API key                 |
| 403    | `FORBIDDEN`      | Insufficient permissions for this resource |
| 404    | `NOT_FOUND`      | Resource does not exist                    |
| 429    | `RATE_LIMITED`   | Too many requests. Back off and retry.     |
| 500    | `INTERNAL_ERROR` | Server error. Retry with backoff.          |

## Request IDs and Tracing

Every API response carries an `x-request-id` header. When reporting an issue, include it. The SDK does not expose response headers, so read it with curl:

```bash
curl -s -D - -o /dev/null "https://api.giantcontext.com/me" \
  -H "Authorization: Bearer $TOKEN" | grep -i x-request-id
```

## Configuration

```typescript
const gc = createGiantContext({
	// Required: your API key, starting with gct_
	apiKey: process.env.GIANTCONTEXT_API_KEY!,

	// Optional: custom API base URL (default: https://api.giantcontext.com)
	baseUrl: "https://api.giantcontext.com",

	// Optional: request timeout in milliseconds (default: 30000)
	timeout: 30000,
});
```

Every method takes an optional last argument for that call alone. Its `timeout` replaces the client's and runs until the whole answer is read:

```typescript
const { data: orgs } = await gc.me.listMyOrganizations({}, { timeout: 5000 });
```

You can also instantiate the class directly:

```typescript
import { GiantContext } from "@giantcontext/sdk-typescript";

const gc = new GiantContext({
	apiKey: process.env.GIANTCONTEXT_API_KEY!,
});
```

## API Reference

<!-- API_REFERENCE_START -->
296 methods across 38 resources.

- [API Keys](#api-keys) (2)
- [Analytics](#analytics) (1)
- [App Members](#app-members) (2)
- [Bug Reports](#bug-reports) (2)
- [Builder](#builder) (17)
- [CRM](#crm) (14)
- [Chat](#chat) (8)
- [Collections](#collections) (7)
- [Content Versions](#content-versions) (3)
- [Developers](#developers) (12)
- [Drafts](#drafts) (8)
- [Email](#email) (21)
- [Feature Requests](#feature-requests) (3)
- [Forms](#forms) (8)
- [Health](#health) (1)
- [Ideas](#ideas) (8)
- [Invitations](#invitations) (3)
- [KB](#kb) (11)
- [Me](#me) (6)
- [Organization Members](#organization-members) (5)
- [Organizations](#organizations) (4)
- [People](#people) (24)
- [Plans](#plans) (6)
- [Project Apps](#project-apps) (6)
- [Project Branding](#project-branding) (2)
- [Project Domains](#project-domains) (2)
- [Project Files](#project-files) (16)
- [Project Foundation](#project-foundation) (3)
- [Project Legal Documents](#project-legal-documents) (5)
- [Project Members](#project-members) (2)
- [Project Redirects](#project-redirects) (2)
- [Project Trash](#project-trash) (6)
- [Project Vars](#project-vars) (5)
- [Project Well-Known Files](#project-well-known-files) (2)
- [Project Workflows](#project-workflows) (5)
- [Projects](#projects) (6)
- [Socials](#socials) (7)
- [Website](#website) (51)

### API Keys

`gc.apiKeys` — List your own API keys across organizations; never returns the secret value, List all API keys in an organization; metadata only, no secret values, and more.

#### `listMyApiKeys`

List your own API keys across organizations; never returns the secret value
Returns all active API keys belonging to the current user. Each key includes its ID, name, creation date, expiration date, and associated organization. The secret key value is not returned for security.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `organizationId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.apiKeys.listMyApiKeys({
  page: 1,
});
```

---

#### `listOrganizationApiKeys`

List all API keys in an organization; metadata only, no secret values
Returns all active API keys for an organization. Each key object includes its ID, name, creation date, expiration date, and the user it is associated with. The secret key value is never returned in list responses. Requires admin or owner role within the organization.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `userId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.apiKeys.listOrganizationApiKeys({
  organizationId: "uuid-organizationId",
  page: 1,
});
```


---

### Analytics

`gc.analytics` — Run an analytics report, and more.

#### `getAnalyticsReport`

Run an analytics report
Analytics for this organization, or one project with projectId, by dimension: website traffic, pages, countries, devices, cities, referrers, campaigns and what visitors clicked, form submissions, or platform activity, events, credit cost, operations and health. field=projectSlug splits totals by project. An oversized report is refused with ways to shrink it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `dimension` | `string` | Yes |
| `projectId` | `string` | No |
| `appId` | `string` | No |
| `startDate` | `string` | No |
| `endDate` | `string` | No |
| `interval` | `string` | No |
| `field` | `string` | No |
| `limit` | `string` | No |
| `action` | `string` | No |
| `appSlug` | `string` | No |
| `appType` | `string` | No |
| `browser` | `string` | No |
| `category` | `string` | No |
| `channel` | `string` | No |
| `city` | `string` | No |
| `contentType` | `string` | No |
| `countryCode` | `string` | No |
| `deviceType` | `string` | No |
| `endpoint` | `string` | No |
| `entityType` | `string` | No |
| `hostname` | `string` | No |
| `httpMethod` | `string` | No |
| `kind` | `string` | No |
| `locale` | `string` | No |
| `mimeType` | `string` | No |
| `model` | `string` | No |
| `os` | `string` | No |
| `outcome` | `string` | No |
| `part` | `string` | No |
| `payments` | `string` | No |
| `platform` | `string` | No |
| `project` | `string` | No |
| `projectSlug` | `string` | No |
| `rating` | `string` | No |
| `referrer` | `string` | No |
| `region` | `string` | No |
| `resource` | `string` | No |
| `resourceType` | `string` | No |
| `role` | `string` | No |
| `sign_ups` | `string` | No |
| `source` | `string` | No |
| `sourceType` | `string` | No |
| `status` | `string` | No |
| `statusCode` | `string` | No |
| `submissions` | `string` | No |
| `tag` | `string` | No |
| `template` | `string` | No |
| `type` | `string` | No |
| `utm_campaign` | `string` | No |
| `utm_content` | `string` | No |
| `utm_medium` | `string` | No |
| `utm_source` | `string` | No |
| `utm_term` | `string` | No |
| `writer` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.analytics.getAnalyticsReport({
  organizationId: "uuid-organizationId",
  page: 1,
  dimension: "value",
});
```


---

### App Members

`gc.appMembers` — Get an app member by ID, List an app's members, and more.

#### `getAppMember`

Get an app member by ID
Retrieves the full details of a specific app member by their membership ID. Returns the member's user profile information (name, email, avatar) along with their assigned role within the app and membership timestamps.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `memberId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.appMembers.getAppMember({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  memberId: "uuid-memberId",
});
```

---

#### `listAppMembers`

List an app's members
Lists the users given a role on this app directly, with their name, email, avatar and app role. Organization and project members without an app role are not included.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `role` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.appMembers.listAppMembers({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```


---

### Bug Reports

`gc.bugReports` — List bug reports you filed, with severity, status and GitHub issue link, List comments for a bug report, and more.

#### `listMyBugReports`

List bug reports you filed, with severity, status and GitHub issue link
Returns a paginated list of bug reports submitted by the current user, filterable by status, severity and source and searchable by title or description. Each report includes its title, description, steps to reproduce, expected/actual behavior, severity, status (open/resolved/cancelled), browser info, page URL, report count, and linked GitHub issue details if any.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `severity` | `string` | No |
| `source` | `string` | No |
| `reportCount` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.bugReports.listMyBugReports({
  page: 1,
});
```

---

#### `listBugReportComments`

List comments for a bug report
Returns all team comments and responses for a specific bug report owned by the current user. Each comment includes its ID, the comment text, the author name, and a creation timestamp. Comments are returned in chronological order.

| Parameter | Type | Required |
|-----------|------|----------|
| `bugReportId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `author` | `string` | No |
| `source` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.bugReports.listBugReportComments({
  bugReportId: "uuid-bugReportId",
  page: 1,
});
```


---

### Builder

`gc.builder` — Delete an element from a document, Add an element to a document, Change an element's attributes or words, and more.

#### `deleteElement`

Delete an element from a document
Deletes one element by its id, with everything inside it and the words only it printed; a section's root deletes the section. Nothing inside a guided section is deleted. A save whose markup names a key with no words in a language the project serves is refused, and so is one that would put live an undefined variable, a field its data does not have, a private file or a private collection; each refusal is a 400 naming what it found. A header, footer, layout, sidebar, dialog or form is live on save; others once published.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.deleteElement({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `insertElement`

Add an element to a document
Adds one element or library section: last inside an element, beside one, or at the end. Its keys get fresh names, and words in the default language are enough: the save translates the rest. A section goes beside another, never inside one; nothing goes inside a guided section. A save whose markup names a key with no words in a language the project serves is refused, and so is one that would put live an undefined variable, a field its data does not have, a private file or a private collection; each refusal is a 400 naming what it found. A header, footer, layout, sidebar, dialog or form is live on save; others once published.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.insertElement({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `updateElement`

Change an element's attributes or words
Sets one element's attributes (null removes one) and the words of the keys in it. A word changed in the default language alone is translated on save; one sent in another language is kept. Platform and section-bound attributes and section settings are refused by name; a guided part takes the words of any key it prints, and only the attributes it declares. A save whose markup names a key with no words in a language the project serves is refused, and so is one that would put live an undefined variable, a field its data does not have, a private file or a private collection; each refusal is a 400 naming what it found. A header, footer, layout, sidebar, dialog or form is live on save; others once published.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.updateElement({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `moveElement`

Move an element within its document
Moves one element, with its contents, words and id, last inside another element or right before or after one in the same document. Nothing moves into, out of or within a guided section. A save whose markup names a key with no words in a language the project serves is refused, and so is one that would put live an undefined variable, a field its data does not have, a private file or a private collection; each refusal is a 400 naming what it found. A header, footer, layout, sidebar, dialog or form is live on save; others once published.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.moveElement({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `setContentVisibility`

Set content visibility
Changes only who may read a document and whether it is advertised. The two flags are independent; only those sent change. A gated document shows anonymous readers the site's Sign In Page when the site has viewer sign-in, and no one can open it when the site has none; a help article or developer doc has that sign-in only when its knowledge base or portal sits under the website's address. A gated document leaves the sitemap, feed and site search, but a listed gated post stays in the blog's post list with its title, excerpt and picture, marked members-only and never pictured from its body; isListed false takes it out. An unlisted document still opens for anyone who has its address. Website pages and posts, help articles and developer docs can be gated; gating a landing or a 404 page is refused.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.setContentVisibility({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `unpublishContent`

Unpublish content
Takes a published document off the public site and returns it to draft, keeping its body, slug, metadata and first-published date. A pending scheduled publish is cancelled, and search engines are told the URL is gone. alreadyInState is true when it was already a draft.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.unpublishContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `getContentRegister`

List document kinds and their fields
Lists every kind of document: its contentType, its app type, which of list, create, meta, html and delete it offers, and the fields a create and a field update take, each with its type and whether it is required.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.getContentRegister({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `getContentOutline`

Get a document's outline
Returns a document's top-level elements in order, each with its element id, section type, first words and size. With an elementId, it also returns that element in full as `element`, its ids and words in every language, so a long document is read a part at a time. An unknown element id answers 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `contentType` | `string` | Yes |
| `contentId` | `string` | Yes |
| `elementId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.getContentOutline({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  contentType: "value",
  contentId: "uuid-contentId",
});
```

---

#### `publishContent`

Publish content
Sets a document's status to published and changes nothing else. Headers, footers, layouts and forms are always live and are refused. Publishing re-indexes it, signals search engines and purges the public cache; alreadyInState means it was live already. Publishing is refused when the content names a key with no words in a language the project serves, an undefined variable, a field its data does not have, a private file or a private collection, and the refusal names each one.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.publishContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `searchContent`

Find a string or a block type inside content
Search the content of pages, posts, KB articles and developer docs in a project — by exact case-insensitive string (query), by block type (blockTypes), or both. A text query also searches each section's heading and subheading, not just block copy. Filter by content type and by draft/published status. Every match reports its full location — contentId (canonical type), sectionId, columnId and blockId — plus matchIn (block, heading or subheading). blockTypes is validated against the content type's palette, so an unknown type errors rather than returning an empty result. The field path, locale and snippet are populated for a text query and null for a pure block-type match, and the locale a match reports is the one that holds it — patching a different locale overwrites another language.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `query` | `string` | No |
| `blockTypes` | `string[]` | No |
| `contentTypes` | `string[]` | No |
| `status` | `string` | No |
| `limit` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.searchContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `listContents`

List an app's documents of one kind
Returns an app's pages, posts, headers, footers, layouts, sidebars, dialogs, articles, docs, emails, email headers or footers, or forms, a page at a time, drafts included. A landing has one, answered as a list of one. Each row's id is the contentId the other content tools take.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `contentType` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.listContents({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
  contentType: "value",
  appId: "uuid-appId",
});
```

---

#### `getContentText`

Read a document's words as Markdown
Returns what a document says as Markdown in reading order, compiled as its page publishes, in the site's default language. Header, footer, sidebar, buttons, form controls, scripts, decorative images and hidden content are left out. A document no site serves answers 409.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `contentType` | `string` | Yes |
| `contentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.getContentText({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  contentType: "value",
  contentId: "uuid-contentId",
});
```

---

#### `getContent`

Get a document to edit
Returns any document: `html` with a data-gc-id on every element and each word in place in the default language, its key in data-gc-key; `locales` with other languages and `{{ 'key' | t }}` words; its fields; its shell, forms and dialogs as references; the collections it reads; and the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `contentType` | `string` | Yes |
| `contentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.builder.getContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  contentType: "value",
  contentId: "uuid-contentId",
});
```

---

#### `createContent`

Create a document of any kind
Creates a page, post, header, footer, layout, sidebar, dialog, article, doc, email, email header or footer, or form in an app, with the fields its kind takes. Answers the new document, whose id is the contentId the other content tools take.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.builder.createContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `updateContent`

Replace a document's whole markup
Replaces one document's markup and, when sent, the words behind its keys, by locale; words not sent are kept. Saved through the document's own save, so it is checked, versioned and, when the document is live, republished.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.builder.updateContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `deleteContent`

Delete a document
Moves one document to the project's trash, where it can be restored. It stops being served at once.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `contentType` | `string` | Yes |
| `contentId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.builder.deleteContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  contentType: "value",
  contentId: "uuid-contentId",
});
```

---

#### `updateContentMeta`

Change a document's fields
Writes the fields sent to one document, such as its name, slug, title, SEO, layout, header or footer, as its kind takes them. Fields not sent keep their values.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.builder.updateContentMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```


---

### CRM

`gc.crm` — Get a CRM activity, List a CRM app's activities, Log a CRM activity, and more.

#### `getCrmActivity`

Get a CRM activity
Returns one CRM activity: a sentence describing something that happened, the app that wrote it, optional JSON data, and the contact or company it is linked to.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `activityId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.getCrmActivity({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  activityId: "uuid-activityId",
});
```

---

#### `listCrmActivities`

List a CRM app's activities
Lists a CRM app's activity timeline, newest first. Each activity is a sentence describing something that happened for a contact or company, tagged with the app that wrote it, with optional JSON data. Search matches the sentence.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `contactId` | `string` | No |
| `companyId` | `string` | No |
| `dealId` | `string` | No |
| `writtenBy` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmActivities({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `logCrmActivity`

Log a CRM activity
Appends a past-tense sentence ('Viewed pricing page') to a contact's or company's timeline, tagged with the app that wrote it and optional JSON data. Activities are append-only.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.crm.logCrmActivity({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `listCrmCompanyActivities`

List a company's CRM activities
Lists the activities logged against a company, newest first, whatever app logged them. Each is a sentence describing what happened, tagged with the app that wrote it, with optional JSON data.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `companyId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `writtenBy` | `string` | No |
| `contactId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmCompanyActivities({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  companyId: "uuid-companyId",
  page: 1,
});
```

---

#### `listCrmCompanyContacts`

List a company's CRM contacts
Lists the CRM contacts linked to a company, by last name then first name, each with name, email, phone, title, department, status, source, tags and company.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `companyId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `source` | `string` | No |
| `title` | `string` | No |
| `department` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmCompanyContacts({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  companyId: "uuid-companyId",
  page: 1,
});
```

---

#### `listCrmCompanyTimeline`

List the activity of a company's people
Merges the activity of everyone at a company into one list, newest first. It reads people across the project, so it is refused without permission to read people as well as access to the company.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `companyId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmCompanyTimeline({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  companyId: "uuid-companyId",
  page: 1,
});
```

---

#### `getCrmCompany`

Get a CRM company
Returns one CRM company: name, website, industry, size, annual revenue, contact details, address, tags, custom properties and a count of its contacts.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `companyId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.getCrmCompany({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  companyId: "uuid-companyId",
});
```

---

#### `listCrmCompanies`

List CRM companies
Lists a CRM app's companies, alphabetical by name, each with a count of its contacts. Search matches name or industry.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `industry` | `string` | No |
| `size` | `string` | No |
| `email` | `string` | No |
| `website` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmCompanies({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `getCrmDeal`

Get a CRM deal
Returns one CRM deal: its name, amount and currency, stage, outcome, expected close, when it closed, and the company and person it belongs to.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `dealId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.getCrmDeal({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  dealId: "uuid-dealId",
});
```

---

#### `deleteCrmDeal`

Delete deal
Moves a CRM deal to the project trash, from where it can be restored. Its timeline entries stay on its company's and person's timelines.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `dealId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.crm.deleteCrmDeal({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  dealId: "uuid-dealId",
});
```

---

#### `updateCrmDeal`

Update deal
Changes the fields sent. A new stage moves the deal and an outcome closes or reopens it, each recorded on its timeline. Refused with a stage the app does not have or with neither a company nor a person left.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `dealId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.updateCrmDeal({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  dealId: "uuid-dealId",
  data: { /* ... */ },
});
```

---

#### `listCrmDeals`

List CRM deals
Lists a CRM app's deals, most recently changed first, each with its amount, stage, outcome (open, won or lost) and the company or person it belongs to. Search matches the name.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `stage` | `string` | No |
| `outcome` | `string` | No |
| `companyId` | `string` | No |
| `personId` | `string` | No |
| `expectedClose` | `string` | No |
| `closedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.listCrmDeals({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createCrmDeal`

Create deal
Opens a deal for a company, a person or both, with a name, an amount and a stage, and records it on their timelines. Refused with neither a company nor a person, or with a stage the app does not have.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.crm.createCrmDeal({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getCrmDealReport`

Report a CRM app's deals
Counts the open deals in each stage, in the app's stage order, and the deals won and lost that closed from `startDate` up to `endDate`, each with a total per currency. A deal in a stage the app no longer has counts in the first. With no `startDate` or `endDate` the window is unbounded on that side.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `startDate` | `string` | No |
| `endDate` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.crm.getCrmDealReport({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```


---

### Chat

`gc.chat` — Get a chat conversation, Reply into a chat conversation as a human operator, Take over a chat conversation from the AI, and more.

#### `getChatConversation`

Get a chat conversation
Retrieve a chat conversation with cursor-based paginated messages. Without a cursor, returns the most recent messages (up to limit). direction=older with cursor/cursorId walks back through history.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `conversationId` | `string` | Yes |
| `cursor` | `string` | No |
| `cursorId` | `string` | No |
| `direction` | `string` | No |
| `limit` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.chat.getChatConversation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  conversationId: "uuid-conversationId",
});
```

---

#### `replyToChatConversation`

Reply into a chat conversation as a human operator
Send a human operator's reply into a conversation. Persists an 'operator' role message and claims the conversation for the operator if it was not already held. With onlyIfFree it sends only when nobody else holds the conversation, and answers 409 CONVERSATION_HELD naming who does. The visitor's widget receives it on its next poll.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `conversationId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.chat.replyToChatConversation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  conversationId: "uuid-conversationId",
  data: { /* ... */ },
});
```

---

#### `takeOverChatConversation`

Take over a chat conversation from the AI
A human operator takes control of a live conversation. While held, the AI answer path stands down and the operator's replies drive the conversation. Returns the resulting hold state.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `conversationId` | `string` | Yes |

**Returns:** `Promise<{
    heldByUserId: string | null;
    heldAt: string | null;
  }>`

```typescript
const result = await gc.chat.takeOverChatConversation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  conversationId: "uuid-conversationId",
});
```

---

#### `releaseChatConversation`

Release a chat conversation back to the AI
Release a conversation a human was holding. The AI answer path resumes for the conversation's next visitor message.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `conversationId` | `string` | Yes |

```typescript
const result = await gc.chat.releaseChatConversation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  conversationId: "uuid-conversationId",
});
```

---

#### `getChatConversationTimeline`

Get a chat visitor's activity trail
Returns what the visitor in this conversation has done across the project, newest first: pages read, forms submitted, other conversations. An identified visitor's whole history is included; otherwise it is that browser's own activity.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `conversationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `limit` | `number` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.chat.getChatConversationTimeline({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  conversationId: "uuid-conversationId",
  page: 1,
});
```

---

#### `listChatConversations`

List chat conversations
Lists a chat app's conversations, most recently updated first, with each one's title, visitor, message, feedback and escalation counts, who holds it, and whether its visitor is typing. Search matches the title or visitor ID.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `visitorId` | `string` | No |
| `userId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.chat.listChatConversations({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `getChatDocument`

Get the chat a chat app shows on a site
Returns the chat app's one chat document in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name and timestamps. The markup is the library's chat sections, one of each part — bubble, panel, visitor, ai, operator, thinking, typing, joined, released, newsletter, error, ask and input — each naming its part in `data-gc-chat-part`. While the chat app's setting `showOnWebsite` is on, every page of the project's website carries this chat. The first read of an app that has none makes it from the default.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.chat.getChatDocument({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `listChatEscalations`

List chat escalations
Lists a chat app's escalations, newest first, with status, visitor contact, summary, originating URL and linked conversation. collecting_contact and collecting_summary are open handoffs; answered means an operator replied before the visitor finished. Search matches visitor email or summary.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `visitorEmail` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.chat.listChatEscalations({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```


---

### Collections

`gc.collections` — Read one item of a collection, Remove an item from a collection, Change an item of a collection, and more.

#### `getCollectionItem`

Read one item of a collection
Returns one item by its id, as its owner keeps it, drafts included, or else as a page listing it receives it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `itemId` | `string` | Yes |
| `appId` | `string` | No |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.collections.getCollectionItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  itemId: "uuid-itemId",
});
```

---

#### `deleteCollectionItem`

Remove an item from a collection
Moves one item to the project trash through the app or project that owns the collection, with the verb its owner declared for delete.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `itemId` | `string` | Yes |
| `appId` | `string` | No |

**Returns:** `Promise<{
    deleted: "true";
  }>`

```typescript
const result = await gc.collections.deleteCollectionItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  itemId: "uuid-itemId",
});
```

---

#### `updateCollectionItem`

Change an item of a collection
Writes the fields sent to one item through the app or project that owns the collection, checked against what it declares for update, with the verb its owner declared.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `itemId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.collections.updateCollectionItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  itemId: "uuid-itemId",
  data: { /* ... */ },
});
```

---

#### `listCollectionReaders`

List a collection's readers
Returns the published documents across the project that read a collection or include a header, footer, layout, sidebar, form, dialog or file, from the read index their publish wrote, with the rows each names. A change to what they read rebuilds them.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `handle` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.collections.listCollectionReaders({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  page: 1,
});
```

---

#### `listCollectionItems`

List a collection's items
Returns one collection's items, resolved through the register as a page that loops over it receives them at publish, a page at a time. An app's collection is that app's items; the project's are the same from anywhere. With lite, each item leaves out long text and nested lists.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `appId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.collections.listCollectionItems({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  page: 1,
});
```

---

#### `createCollectionItem`

Add an item to a collection
Adds a collection item: a website page, post or team member, a knowledge base article or category, a project variable, a legal document version, or an item of an authored collection. A page, post or article gets its fields, not its markup. Fields are checked against what the collection takes.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `collectionKey` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.collections.createCollectionItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  collectionKey: "value",
  data: { /* ... */ },
});
```

---

#### `getCollectionRegister`

Read the collection register
Returns the project's collection register: each collection's name, owner, item schema, readers, availability and what may be written to it, and the fields of `site` and `page`. Describes data; returns no items.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.collections.getCollectionRegister({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```


---

### Content Versions

`gc.contentVersions` — Restore a content version, Get a content version, List a document's version history, and more.

#### `restoreContentVersion`

Restore a content version
Saves a prior version's markup and words back to its document as an edit is saved, so it goes live as an edit does. A new 'revert' version is added and later history is kept. A version from before the document had markup is refused with a 409. A save whose markup names a key with no words in a language the project serves is refused, and so is one that would put live an undefined variable, a field its data does not have, a private file or a private collection; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `versionId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.contentVersions.restoreContentVersion({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  versionId: "uuid-versionId",
});
```

---

#### `getContentVersion`

Get a content version
Returns a single content version with its snapshot: the document as that version left it, its markup and the copy behind its keys. A version recorded before versions held the document has no markup.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `versionId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.contentVersions.getContentVersion({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  versionId: "uuid-versionId",
});
```

---

#### `listContentVersions`

List a document's version history
Returns one document's version history, newest first, without snapshots. It opens to whoever may read that document in its own app. Each agent edit and each restore records its own version; a person's saves from one place within ten minutes fold into one.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `source` | `string` | No |
| `createdBy` | `string` | No |
| `version` | `string` | No |
| `createdAt` | `string` | No |
| `contentType` | `string` | Yes |
| `contentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.contentVersions.listContentVersions({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
  contentType: "value",
  contentId: "uuid-contentId",
});
```


---

### Developers

`gc.developers` — Get one category's own fields, Delete developer doc category, Edit a developer docs category's text, and more.

#### `getDevelopersDocCategory`

Get one category's own fields
Retrieves a single developer docs category by its ID, including its name, slug, description, parent relationship, icon, and display order. Returns 404 if the category does not exist or has been soft-deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.developers.getDevelopersDocCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
});
```

---

#### `deleteDevelopersDocCategory`

Delete developer doc category
Soft-deletes a developer docs category by moving it to the trash. Returns 404 if the category does not exist or is already deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.developers.deleteDevelopersDocCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
});
```

---

#### `updateDevelopersDocCategoryMeta`

Edit a developer docs category's text
Updates a developer docs category's internal handle (name), the title readers see in navigation, and its description. Only the fields sent change. It cannot change the slug, parent, order or icon.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.developers.updateDevelopersDocCategoryMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
  data: { /* ... */ },
});
```

---

#### `listDevelopersDocCategories`

List developer docs categories
Lists a developer docs app's categories as a tree: each carries its children inline, sorted by display order, and a root has a null parentId. Trashed categories are left out.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `slug` | `string` | No |
| `icon` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.listDevelopersDocCategories({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createDevelopersDocCategory`

Create a developer docs category
Creates a developer docs category. Its slug must be unique within the app or it is refused with a 409. parentId nests it under another category; order sets its place among siblings and is assigned when absent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.developers.createDevelopersDocCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getDevelopersDoc`

Get one doc with its markup, copy, page fields and shell
Returns one developer doc by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties` (its order, its categoryIds, and a stored `websiteAppId` that neither its address nor its shell reads). Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `docId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.getDevelopersDoc({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  docId: "uuid-docId",
});
```

---

#### `deleteDevelopersDoc`

Delete developer doc
Moves a developer doc to the project trash, where it can be restored. Its published page is taken down, its files stop counting as in use, and it leaves what the developer docs assistant answers from. Returns 404 if the doc does not exist or is already in the trash.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `docId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.developers.deleteDevelopersDoc({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  docId: "uuid-docId",
});
```

---

#### `updateDevelopersDocMeta`

Update a developer doc's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
Updates the page fields of a developer doc, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside, and a stored website app id that neither its address nor its shell reads. It also takes the categories the doc is filed in and its position in the docs menu. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. The slug is unique within the app, and a published doc whose slug changes moves its page to the new address and keeps a redirect from the old one. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `docId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.updateDevelopersDocMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  docId: "uuid-docId",
  data: { /* ... */ },
});
```

---

#### `listDevelopersDocs`

List docs in a developer portal, newest first
Lists all developer docs for the specified app, with support for pagination, filtering by category, filtering by publish status, and full-text search across names and slugs. Returns docs sorted by creation date (newest first) by default.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `isListed` | `string` | No |
| `categoryId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.listDevelopersDocs({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createDevelopersDoc`

Create a doc, empty or holding its markup; slug must be unique, status defaults to draft
Creates a new developer doc in the specified app. name and slug are both required, and the slug is the URL segment: it must be unique within the app or the call fails with a 409. `html` and `locales` create it holding its document, written as a save writes them: the markup carries each element's settings as attributes and each word as `{{ 'key' | t }}`, and `locales` is the text behind those keys. Without them it starts empty. categoryIds files the doc under one or more categories, and order sets its position among the app's docs, after the last one when absent. status defaults to 'draft' while isListed defaults to true. A doc created as 'published' is also added to what the developer docs assistant answers from, so publishing is more than a visibility change. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.developers.createDevelopersDoc({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `updateDevelopersLandingMeta`

Update the developer portal landing page's title, SEO, excerpt, tags, images and shell
Updates the page fields of the developer portal landing page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside, and a stored website app id that neither its address nor its shell reads. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is its address and cannot change, though sending the slug it has is accepted. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.updateDevelopersLandingMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getDevelopersSyncLogs`

Get the SDK and OpenAPI sync status and recent runs; diagnostic only, starts nothing
Returns recent SDK sync events and last-synced timestamps for both OpenAPI and SDK sync, newest first. It is diagnostic only: it reports syncs and cannot start one.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.developers.getDevelopersSyncLogs({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```


---

### Drafts

`gc.drafts` — Unarchive a draft, Archive a draft, Draft AI edits to existing content, and more.

#### `unarchiveDraft`

Unarchive a draft
Puts an archived draft back in the default list. A draft that is not archived is returned unchanged.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `draftId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.drafts.unarchiveDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  draftId: "uuid-draftId",
});
```

---

#### `archiveDraft`

Archive a draft
Hides an accepted or partially accepted draft from the default list without deleting it, keeping it as a record of what was proposed and decided. A draft in any other status is refused.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `draftId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.drafts.archiveDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  draftId: "uuid-draftId",
});
```

---

#### `generateEditDraft`

Draft AI edits to existing content
Stages AI edits to existing content as a reviewable draft. The AI builds the edited copy in the background, so this returns a draftId with status 'pending'. Live content changes only when the draft is accepted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<{
    draftId: string;
    status: unknown;
    packageId?: string | null;
  }>`

```typescript
const result = await gc.drafts.generateEditDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `getDraft`

Get a draft and its build status
Returns one AI-generated draft: its prompt, generated content, tool calls and sources, with a quality score and issues when vision QA ran. status is 'pending' while it builds, five to fifteen minutes for a new page and less for an edit, then 'ready', 'failed' or 'cancelled'.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `draftId` | `string` | Yes |
| `lite` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.drafts.getDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  draftId: "uuid-draftId",
});
```

---

#### `deleteDraft`

Delete a draft
Permanently deletes a rejected, failed or cancelled draft. A draft in any other status is refused with 409.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `draftId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.drafts.deleteDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  draftId: "uuid-draftId",
});
```

---

#### `generateNewDraft`

Draft new content from a prompt
Generates new content as a reviewable draft from a prompt; nothing publishes until it is accepted. The AI builds layout, copy, styles and a vision check in the background, in five to fifteen minutes, so this returns a draftId with status 'pending'. contentType defaults to 'website_page'.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<{
    draftId: string;
    status: unknown;
    packageId?: string | null;
  }>`

```typescript
const result = await gc.drafts.generateNewDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `createEditDraft`

Create a copy-on-write draft of existing content for manual editing, no AI
Creates a draft copy of existing content for non-destructive editing. The original stays untouched until the draft is accepted. On accept, the copy's content replaces the original. On reject, the copy is deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<{
    draftId: string;
    status: unknown;
    packageId?: string | null;
  }>`

```typescript
const result = await gc.drafts.createEditDraft({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `listDrafts`

List a project's drafts
Lists a project's AI-generated drafts, newest first. Archived drafts are left out unless includeArchived is true.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `name` | `string` | No |
| `prompt` | `string` | No |
| `contentType` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |
| `includeArchived` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.drafts.listDrafts({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Email

`gc.email` — Send transactional email, Get a contact's email timeline, Get one email with its markup, copy, subject and status, and more.

#### `sendTransactionalEmail`

Send transactional email
Sends a single transactional email to a specific recipient using an email template. Used for one-off emails like order confirmations, password resets, etc.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<{
    success: boolean;
    error?: string;
  }>`

```typescript
const result = await gc.email.sendTransactionalEmail({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getContactEmailTimeline`

Get a contact's email timeline
Returns a contact's past and planned email sends, upcoming first, then recent, each with opens, clicks, bounces and complaints, and the contact's replies to it as text. A send staged in a ready Mind sends draft carries that draftId, and the response's draftId names the contact's active sends draft.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `contactId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.getContactEmailTimeline({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  contactId: "uuid-contactId",
});
```

---

#### `getEmail`

Get one email with its markup, copy, subject and status
Returns one email by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its slug, status, publish dates and header and footer ids, the rest null), and what only an email has in `properties` (its subject, preheader and trigger description). Beside it, by reference (contentType, id and name): the header and footer it is sent inside and the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `emailId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.getEmail({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  emailId: "uuid-emailId",
});
```

---

#### `deleteEmail`

Delete email
Soft-deletes an email by moving it to the project trash. Can be restored from trash later. Refused with 409 EMAIL_HAS_SENDS once the email has gone out to people, because those sends are kept. Test sends alone do not refuse it: they are deleted with the email and do not come back on restore.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `emailId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.email.deleteEmail({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  emailId: "uuid-emailId",
});
```

---

#### `updateEmailMeta`

Update an email's name, slug, subject, preheader, send-trigger sentence, header and footer, not its markup or status
Updates the fields that describe an email rather than govern it: its internal name and slug, the subject line, the preheader, and the trigger description saying when the Mind should send it. Only the fields you send are changed. An email is sent rather than served, so its slug is no public address, but a code-triggered send finds the email by it. Subject and preheader are the two reader-facing strings, and they are what an inbox prints side by side; emails have no title. Left null, the preheader slot is filled by whatever the body opens with. Can rebind the header and footer. Cannot change the email's markup, copy or status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `emailId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.updateEmailMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  emailId: "uuid-emailId",
  data: { /* ... */ },
});
```

---

#### `listEmails`

List emails in an email app, A to Z by name unless sorted
Returns a list of all emails for the specified app. Each email includes its name, subject line, trigger description, markup (`html`) and words (`locales`), and associated header/footer references. The trigger description is natural language, and it is what Mind reads to decide what to send to which contact and when.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `slug` | `string` | No |
| `name` | `string` | No |
| `headerId` | `string` | No |
| `footerId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.listEmails({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `getEmailFooter`

Get one email footer with its markup and copy
Returns one email footer by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `footerId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.getEmailFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  footerId: "uuid-footerId",
});
```

---

#### `deleteEmailFooter`

Delete email footer
Moves an email footer to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent. Refused with 409 EMAIL_FOOTER_IN_USE, naming them, while emails use it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `footerId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.email.deleteEmailFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  footerId: "uuid-footerId",
});
```

---

#### `listEmailFooters`

List footers in an email app, A to Z by name unless sorted
Returns a list of all email footers for the specified app. A footer is the branded close shared by the emails that name it; the sender's details and the unsubscribe link are not in it, the send prints them below it from the email app's settings.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.listEmailFooters({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createEmailFooter`

Create a reusable email footer, empty or holding its markup
Creates a new email footer, the branded close shared by the emails that name it. Leave the unsubscribe link, the postal address and the why-you-get-this line out: every campaign prints them below the footer from the email app's settings. `html` and `locales` create it holding its document, written as a save writes them: the markup carries each element's settings as attributes and each word as `{{ 'key' | t }}`, and `locales` is the text behind those keys. Without them it starts empty. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.email.createEmailFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getEmailHeader`

Get one email header with its markup and copy
Returns one email header by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `headerId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.getEmailHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  headerId: "uuid-headerId",
});
```

---

#### `deleteEmailHeader`

Delete email header
Moves an email header to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent. Refused with 409 EMAIL_HEADER_IN_USE, naming them, while emails use it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `headerId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.email.deleteEmailHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  headerId: "uuid-headerId",
});
```

---

#### `listEmailHeaders`

List headers in an email app, A to Z by name unless sorted
Returns a list of all email headers for the specified app. Headers contain branding and navigation elements prepended to emails.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.listEmailHeaders({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createEmailHeader`

Create a reusable email header, empty or holding its markup
Creates a new email header for branding and navigation. A header is shared across emails rather than built per send. `html` and `locales` create it holding its document, written as a save writes them: the markup carries each element's settings as attributes and each word as `{{ 'key' | t }}`, and `locales` is the text behind those keys. Without them it starts empty. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.email.createEmailHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `cancelEmailNewsletter`

Cancel a newsletter
Stops a newsletter. One still waiting for its time sends nothing; one already going cancels every send not yet handed to the mail provider, such as those held for the next day by the daily limit. A send already gone cannot be called back. Cancelling again answers the newsletter as it is.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `newsletterId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.cancelEmailNewsletter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  newsletterId: "uuid-newsletterId",
});
```

---

#### `listEmailNewsletters`

List newsletters
Lists an email app's newsletters, newest first: each email sent once to everyone on the newsletter, when it goes or went, how many it reached, and how many of its sends have gone, wait, failed or were cancelled. Filters by email.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `emailId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.listEmailNewsletters({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createEmailNewsletter`

Send an email to the newsletter
Sends a published email once to everyone on the newsletter, now or at scheduledFor: each active person whose address is subscribed and not suppressed, and who has not had this email as a newsletter. Each gets one send, which goes through the same checks as any campaign send; past the project's daily limit the rest go the next day. dryRun answers how many it reaches and what it costs and sends nothing. Refused with 409 for an email no newsletter can carry (EMAIL_NOT_PUBLISHED, EMAIL_REQUIRED_BY_CODE, EMAIL_SENT_BY_MIND), while the email app's settings lack the sender's details (SENDER_DETAILS_MISSING) or the email prints a name nothing fills (UNFILLABLE_NAMES), while a newsletter of this email is already waiting (NEWSLETTER_WAITING), and when nobody is left to send it to (NEWSLETTER_NOBODY); with 402 when the balance cannot pay for it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.createEmailNewsletter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getEmailSend`

Get an email send
Returns one send and its full event log: delivered, open, click, bounce, complaint and unsubscribe.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `sendId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.getEmailSend({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  sendId: "uuid-sendId",
});
```

---

#### `updateEmailSend`

Reschedule or cancel an email send
Reschedules or cancels a send that has not gone out, or replaces its notes; status queued with no scheduledFor sends it at once. A send already sent or failed is refused with 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `sendId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.updateEmailSend({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  sendId: "uuid-sendId",
  data: { /* ... */ },
});
```

---

#### `listEmailSends`

List email sends
Lists an email app's past, queued and planned sends, latest first by sent time, else scheduled time, else creation time. Filters by email, contact or status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `emailId` | `string` | No |
| `contactId` | `string` | No |
| `status` | `string` | No |
| `locale` | `string` | No |
| `recipientEmail` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.email.listEmailSends({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createEmailSend`

Create an email send
Creates a send to one contact, planned or queued. A planned send emails nothing and Mind may reorder it; a queued send is sent at its scheduledFor, or at once without one. Only the delivery records sent or failed. Refused with 409 until the email app's settings give the sender's name, postal address and one more way to reach them, which every campaign prints at its foot, and the address a reply goes to, with 409 UNFILLABLE_NAMES while the email prints a name no contact field, contact property or tracking link fills, and with 409 EMAIL_NOT_PUBLISHED while the email is a draft.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.email.createEmailSend({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```


---

### Feature Requests

`gc.featureRequests` — List everyone's feature requests ranked by votes, showing whether you voted, List feature requests you filed, with status, vote count and GitHub issue link, List comments for a feature request, and more.

#### `listPopularFeatureRequests`

List everyone's feature requests ranked by votes, showing whether you voted
Returns all non-merged, non-cancelled feature requests sorted by vote count. Includes whether the current user has voted for each request and the comment count. Does not expose user identity information for privacy.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `priority` | `string` | No |
| `voteCount` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.featureRequests.listPopularFeatureRequests({
  page: 1,
});
```

---

#### `listMyFeatureRequests`

List feature requests you filed, with status, vote count and GitHub issue link
Returns all feature requests submitted by the current user (up to 100). Each request includes its title, description, priority, status (open/planned/shipped/cancelled), vote count, and linked GitHub issue details if any.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `priority` | `string` | No |
| `source` | `string` | No |
| `voteCount` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.featureRequests.listMyFeatureRequests({
  page: 1,
});
```

---

#### `listFeatureRequestComments`

List comments for a feature request
Returns all team comments and responses for a specific feature request owned by the current user. Each comment includes its ID, the comment text, the author name, and a creation timestamp. Comments are returned in chronological order.

| Parameter | Type | Required |
|-----------|------|----------|
| `featureRequestId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `author` | `string` | No |
| `source` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.featureRequests.listFeatureRequestComments({
  featureRequestId: "uuid-featureRequestId",
  page: 1,
});
```


---

### Forms

`gc.forms` — Count a form's blocked submissions, Get one form's markup, copy and settings, Delete form, and more.

#### `getFormBlockedSubmissions`

Count a form's blocked submissions
Returns how many submissions this form refused in the last windowDays, grouped by reason, with each reason's latest occurrence. Reasons are 'honeypot' for the always-on trap and 'captcha:<verdict>' for the paid bot check, which runs while the project's website has settings.botCheck on. Refused payloads are never stored, so only counts return.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |
| `windowDays` | `number` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.getFormBlockedSubmissions({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
});
```

---

#### `getForm`

Get one form's markup, copy and settings
Returns one form by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its slug, the rest null for a form), and what only its type has in `properties` (its description, settings, whether it is active, and `submissionCount`, the submissions it holds, which a `settings.maxSubmissions` caps). Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.getForm({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
});
```

---

#### `deleteForm`

Delete form
Soft-delete a form by moving it to the trash. The form and its data are not permanently destroyed and can potentially be restored. Requires app settings write permission. Returns a success indicator.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.forms.deleteForm({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
});
```

---

#### `updateFormMeta`

Update a form's name, description, settings and whether it accepts answers; not its markup or slug
Updates the fields that describe a form rather than its markup: its internal name, its description, whether it accepts answers (isActive), and its settings — the message a visitor sees after submitting, the submission limit, the most submissions it takes, the words shown once it is full or switched off, and the CRM tags. Only the fields you send are changed, and settings merge per key, so sending one leaves the rest alone; a key sent as null is cleared. The editable settings are successMessage, submissionLimit, maxSubmissions, fullMessage, closedMessage, hideFormOnComplete, closeDialogOnComplete, gcUrlRedirect, tags and source; the bot check is the site's (the website app's settings.botCheck), not a form's. Every page showing the form is rebuilt after a change. Cannot change the form's slug, markup or copy.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.updateFormMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
  data: { /* ... */ },
});
```

---

#### `getFormSubmission`

Get a form submission
Returns one form submission: its answers keyed by form field, a label for each answer in the caller's language, and metadata including user agent, IP address, referer, time, tags and source.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |
| `submissionId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.getFormSubmission({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
  submissionId: "uuid-submissionId",
});
```

---

#### `exportFormSubmissions`

Download a form's submissions as CSV
Writes every submission of a form that matches the search and filters as one CSV file, unpaged, newest first unless sort says otherwise. The first column is the time each was sent, in UTC, written as 2026-12-29 14:05:00; then one column per form field in the form's order, headed by its label in the caller's language, a choice written in its option's words; then any stored answer no current field claims, under its key. A file answer is written as the file's name, never its address. A value starting with =, +, - or @ that is not a plain number is written after an apostrophe, so a spreadsheet does not run it as a formula. The content starts with a byte-order mark so Excel and Google Sheets read its accents as written. It reads only; it changes no submission.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |
| `search` | `string` | No |
| `createdAt` | `string` | No |
| `sort` | `string` | No |

**Returns:** `Promise<{
    filename: string;
    content: string;
    count: number;
  }>`

```typescript
const result = await gc.forms.exportFormSubmissions({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
});
```

---

#### `listFormSubmissions`

List a form's submissions
Lists a form's submissions, newest first, each with its answers and metadata: user agent, IP address, referer, time, tags and source. Search matches any value inside the answers, ignoring case. Sorts on createdAt only.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `formId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.listFormSubmissions({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  formId: "uuid-formId",
  page: 1,
});
```

---

#### `listForms`

List forms in a Forms app with their submission counts, A to Z by name unless sorted
Returns a paginated list of the forms in the specified Forms app. Each form includes its id, name, slug, description, markup (`html`) and copy (`locales`), settings, whether it is active, its timestamps and how many submissions it has received. search matches name or slug case-insensitively, and the filter keys are slug, isActive, createdAt and updatedAt. Sorting is available over name, slug, isActive, createdAt and updatedAt, by name A to Z by default; submissionCount cannot be sorted on, because it is counted by a join the pager does not carry.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `slug` | `string` | No |
| `isActive` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.forms.listForms({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```


---

### Health

`gc.health` — Get an LLM-generated message, proving the AI pipeline is live, and more.

#### `getHealthEcho`

Get an LLM-generated message, proving the AI pipeline is live
Sends a prompt to the AI service, which calls the language model to generate a unique message. A successful response with a message confirms the full chain is working: API, then AI service, then the model. The model is asked at most once a minute; within the minute every caller gets that minute's message.

**Returns:** `Promise<{
    status: string;
    message?: string;
    error?: string;
  }>`

```typescript
const result = await gc.health.getHealthEcho();
```


---

### Ideas

`gc.ideas` — Unarchive an idea, Approve an idea, Archive an idea, and more.

#### `unarchiveIdea`

Unarchive an idea
Puts an archived idea back in the default list. Any archived idea can be unarchived, whatever its status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `ideaId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.unarchiveIdea({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  ideaId: "uuid-ideaId",
});
```

---

#### `approveIdea`

Approve an idea
Approves a pending idea and prepares its plan, the stage before a draft. When a ready plan already exists, it accepts that plan instead and starts its draft. An idea not in 'pending' status, or one whose active plan is not 'ready', is refused.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `ideaId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.approveIdea({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  ideaId: "uuid-ideaId",
  data: { /* ... */ },
});
```

---

#### `archiveIdea`

Archive an idea
Hides a finished idea from the default list without deleting it; nothing else about it changes. A dismissed idea can always be archived. An idea that became a draft can be archived once that draft is finished.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `ideaId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.archiveIdea({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  ideaId: "uuid-ideaId",
});
```

---

#### `dismissIdea`

Dismiss an idea
Dismisses a pending idea, with an optional reason Mind weighs: it offers neither the same change to the same item until the item changes, nor an idea on the subject until the owner's newer material says otherwise.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `ideaId` | `string` | Yes |
| `data` | `{
    reason?: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.dismissIdea({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  ideaId: "uuid-ideaId",
  data: { /* ... */ },
});
```

---

#### `getIdea`

Get an idea's rationale and outline
Returns one Mind idea: title, rationale, outline, priority, similarity score and status. The rationale says why the content should exist and the outline is a brief for generating it. A lower similarity score means a bigger gap from existing content.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `ideaId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.getIdea({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  ideaId: "uuid-ideaId",
});
```

---

#### `getMindStatus`

Where Mind stands on a project
Answers what waits on a person, how many proposals wait for room, whether Mind is reading the project now, when it last did, whether it is caught up, and this month's spend against its budget.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.getMindStatus({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `listIdeas`

List Mind ideas for a project
Lists a project's Mind ideas. An idea proposes one change: an edit to a page new material bears on, a new page for material with no home, or removing something nothing reaches any more. Each has a name, rationale, priority, target content type and status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `priority` | `string` | No |
| `appId` | `string` | No |
| `contentType` | `string` | No |
| `targetContentType` | `string` | No |
| `operationKey` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |
| `includeArchived` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.listIdeas({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `startIdeaGeneration`

Start this project's idea generation now
Generates this project's ideas now, when its inputs have changed and settled, instead of waiting for the ten-minute tick. It does not force a run: a project with nothing pending, mid-ingest or already running answers started=false with the reason, and no model is called. It returns no ideas itself.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.ideas.startIdeaGeneration({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```


---

### Invitations

`gc.invitations` — Resend an invitation, Get an invitation by ID, List organization invitations, and more.

#### `resendOrganizationInvitation`

Resend an invitation
Sends the invitation email again to the same address and extends the expiry by seven days. Each email carries a new link, and the links in earlier emails keep working until the invitation is accepted or expires. The 'invitationId' param is the invitation UUID. Returns the invitation with 'emailSent' reporting whether the mail went out — a false value means the invitation is still pending and the email failed, not that the call failed. Returns 400 if the invitation was already accepted, and 404 if it does not exist. Requires owner or admin role.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `invitationId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.invitations.resendOrganizationInvitation({
  organizationId: "uuid-organizationId",
  invitationId: "uuid-invitationId",
});
```

---

#### `getOrganizationInvitation`

Get an invitation by ID
Retrieves a single invitation by its ID within an organization. Returns the invitation object including invitee email, assigned role, status (pending, accepted, expired), creator, and timestamps. The 'invitationId' param is the invitation UUID. Returns 404 if the invitation does not exist.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `invitationId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.invitations.getOrganizationInvitation({
  organizationId: "uuid-organizationId",
  invitationId: "uuid-invitationId",
});
```

---

#### `listOrganizationInvitations`

List organization invitations
Lists an organization's invitations, open, accepted and expired, each with the invitee's email, role, creation date and expiry. There is no status field: acceptedAt is set once accepted, and one not accepted is open until expiresAt passes. Only an owner or admin may list them.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `role` | `string` | No |
| `email` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.invitations.listOrganizationInvitations({
  organizationId: "uuid-organizationId",
  page: 1,
});
```


---

### KB

`gc.kb` — Get one article with its markup, copy, page fields and shell, Delete KB article, Update a knowledge base article's title, slug, SEO, excerpt, tags, images, shell, categories and menu position, and more.

#### `getKbArticle`

Get one article with its markup, copy, page fields and shell
Returns one knowledge base article by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties` (its order, its categoryIds, and a stored `websiteAppId` that neither its address nor its shell reads). Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `articleId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.kb.getKbArticle({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  articleId: "uuid-articleId",
});
```

---

#### `deleteKbArticle`

Delete KB article
Soft-deletes a knowledge base article by moving it to the trash. Also removes the article from the AI knowledge base. Returns 404 if the article does not exist or is already deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `articleId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.kb.deleteKbArticle({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  articleId: "uuid-articleId",
});
```

---

#### `updateKbArticleMeta`

Update a knowledge base article's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
Updates the page fields of a knowledge base article, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside, and the website app whose shell it borrows. It also takes the categories the article is filed in, the first of which is in its address, and its position in the knowledge base menu. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. The slug is unique within the app, and a published article whose slug changes keeps a redirect from its old address. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `articleId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.kb.updateKbArticleMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  articleId: "uuid-articleId",
  data: { /* ... */ },
});
```

---

#### `listKbArticles`

List articles in one KB app, newest first
Lists all knowledge base articles for the specified app, with support for pagination, filtering by category, filtering by publish status, and full-text search across names and slugs. Returns articles sorted by creation date (newest first) by default.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `slug` | `string` | No |
| `status` | `string` | No |
| `isListed` | `string` | No |
| `categoryId` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |
| `publishedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.kb.listKbArticles({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createKbArticle`

Create an article, empty or holding its markup; publishing also adds it to AI chat
Creates a new knowledge base article in the specified app. name and slug are both required, and the slug is the URL segment: it must be unique within the app or the call fails with a 409. `html` and `locales` create it holding its document, written as a save writes them: the markup carries each element's settings as attributes and each word as `{{ 'key' | t }}`, and `locales` is the text behind those keys. Without them it starts empty. Display order is assigned automatically, categoryIds files the article under one or more categories, and order sets its position within them. featuredImageUrl takes a file reference (file:{uuid}) rather than a resolved URL, which keeps the image tracked as in-use so it cannot be deleted out from under the article. layoutId, headerId and footerId bind the shell it renders inside, and omitting them inherits the app default. status defaults to 'draft' while isListed defaults to true. An article created as 'published' is added to what the knowledge base assistant answers from. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.kb.createKbArticle({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getKbCategory`

Get a knowledge base category
Returns one knowledge base category: name, slug, description, parent, icon and display order, without its articles. A missing or trashed category is a 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.kb.getKbCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
});
```

---

#### `deleteKbCategory`

Delete KB category
Soft-deletes a knowledge base category by moving it to the trash. Returns 404 if the category does not exist or is already deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.kb.deleteKbCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
});
```

---

#### `updateKbCategoryMeta`

Update a category's handle, public title and description; cannot re-slug, reorder or re-parent it
Updates a knowledge base category's internal handle, its public title and its description, the blurb shown beneath it in listings and on its own page. Only the fields you send are changed. name is the handle operators search by and no reader ever sees; title is the label on the page and in listings. Cannot change the category's slug or icon, reorder it, or move it in the hierarchy — a category slug sits in the public path of every article beneath it and re-slugging leaves no redirect.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `categoryId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<Record<string, unknown>>`

```typescript
const result = await gc.kb.updateKbCategoryMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  categoryId: "uuid-categoryId",
  data: { /* ... */ },
});
```

---

#### `listKbCategories`

List knowledge base categories
Lists a knowledge base app's categories as a tree: each carries its children inline, sorted by display order, and a root has a null parentId. Trashed categories are left out.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `slug` | `string` | No |
| `icon` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.kb.listKbCategories({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createKbCategory`

Create a category, optionally nested under a parent; order assigned automatically
Creates a new knowledge base category in the specified app. name and slug are both required, and the slug is the URL segment: it must be unique within the app or the call fails with a 409. parentId nests the category under another, order sets its position among siblings and is assigned automatically when absent, and icon and description are display only. Categories are used to organize articles within the knowledge base.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.kb.createKbCategory({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `updateKbLandingMeta`

Update the knowledge base landing page's title, SEO, excerpt, tags, images and shell
Updates the page fields of the knowledge base landing page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside, and a stored website app id that neither its address nor its shell reads. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is its address and cannot change, though sending the slug it has is accepted. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.kb.updateKbLandingMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```


---

### Me

`gc.me` — List your suspension appeal thread, both your messages and admin replies, List the caller's notifications, filterable by read status and type, List my organizations, and more.

#### `listMySuspensionMessages`

List your suspension appeal thread, both your messages and admin replies
Returns the full suspension appeal message thread for the current user. Each message includes the sender (user or admin), the message content, and a timestamp. Only available to users with an active or past suspension.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `authorType` | `string` | No |
| `authorId` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.listMySuspensionMessages({
  page: 1,
});
```

---

#### `listMyNotifications`

List the caller's notifications, filterable by read status and type
Returns a paginated list of notifications for the authenticated user. Filters are read status, type, subject — what a notification is about, such as ai-content, billing, or platform for operator notices — and scope, as a scopeKind with its scopeId. Each notification includes its type, title, message, read status, and associated resource reference.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `id` | `string` | No |
| `status` | `string` | No |
| `type` | `string` | No |
| `kind` | `string` | No |
| `scopeKind` | `string` | No |
| `scopeId` | `string` | No |
| `subject` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.listMyNotifications({
  page: 1,
});
```

---

#### `listMyOrganizations`

List my organizations
Lists the organizations the signed-in user belongs to, each with its ID, name, slug, logo URL and the user's role in it (owner, admin, editor or viewer).

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `slug` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.listMyOrganizations({
  page: 1,
});
```

---

#### `listMyInvitations`

List my pending invitations
Lists the pending organization invitations addressed to the signed-in user's email, each with the organization, the role offered, who sent it and when.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `role` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.listMyInvitations({
  page: 1,
});
```

---

#### `listMyActivities`

List my activity
Lists the signed-in user's own actions and those taken on their own account, never another member's activity in an organization or project. Each entry has the action, the resource type and ID it touched, the actor and a timestamp.

| Parameter | Type | Required |
|-----------|------|----------|
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `action` | `string` | No |
| `resourceType` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.listMyActivities({
  page: 1,
});
```

---

#### `getMe`

Get my profile and memberships
Returns the signed-in user's profile, preferences, suspension status and isPlatformAdmin flag. Roles are per organization, project and app, in organizations[].memberRole, projects[].role and apps[].role; `permissions` is empty except for platform admins. Creates the user on first sign-in.

**Returns:** `Promise<object>`

```typescript
const result = await gc.me.getMe();
```


---

### Organization Members

`gc.organizationMembers` — List a member's project access, List a member's app access, Get member activities, and more.

#### `listMemberProjectMemberships`

List a member's project access
Lists every project in the organization with the given member's role on it, or null where they have no direct project membership.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `memberId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `role` | `string` | No |
| `joinedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizationMembers.listMemberProjectMemberships({
  organizationId: "uuid-organizationId",
  memberId: "uuid-memberId",
  page: 1,
});
```

---

#### `listMemberAppMemberships`

List a member's app access
Lists every app across the organization's projects with the given member's role on it, or null where they have none, each with its project. A project role does not grant access inside an app.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `memberId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `appType` | `string` | No |
| `role` | `string` | No |
| `projectId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizationMembers.listMemberAppMemberships({
  organizationId: "uuid-organizationId",
  memberId: "uuid-memberId",
  page: 1,
});
```

---

#### `listOrganizationMemberActivities`

Get member activities
Returns a paginated activity feed for a specific member within an organization. Activities include actions the member has performed such as project updates, document edits, member management changes, and settings modifications. Each activity entry includes the action type, resource details, and timestamp. Supports pagination via page and pageSize query parameters.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `memberId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `action` | `string` | No |
| `resourceType` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizationMembers.listOrganizationMemberActivities({
  organizationId: "uuid-organizationId",
  memberId: "uuid-memberId",
  page: 1,
});
```

---

#### `getOrganizationMember`

Get an organization member
Returns one organization member by member ID, not user ID: their name, email, avatar, role, title and join date. A member not in this organization is a 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `memberId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizationMembers.getOrganizationMember({
  organizationId: "uuid-organizationId",
  memberId: "uuid-memberId",
});
```

---

#### `listOrganizationMembers`

List organization members
Lists an organization's members, each with member ID, name, email, avatar, role (owner, admin, editor or viewer), title and join date.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `role` | `string` | No |
| `title` | `string` | No |
| `userId` | `string` | No |
| `invitedBy` | `string` | No |
| `joinedAt` | `string` | No |
| `invitedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizationMembers.listOrganizationMembers({
  organizationId: "uuid-organizationId",
  page: 1,
});
```


---

### Organizations

`gc.organizations` — Get a service account, List an organization's service accounts, newest first, Get an organization, and more.

#### `getServiceAccount`

Get a service account
Returns the full details of a specific service account, including its name, description, role, and creation metadata. Only organization owners and admins can view service account details.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `accountId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizations.getServiceAccount({
  organizationId: "uuid-organizationId",
  accountId: "uuid-accountId",
});
```

---

#### `listServiceAccounts`

List an organization's service accounts, newest first
Returns all service accounts configured for the organization. Service accounts are non-human identities used for programmatic API access via API keys. Only organization owners and admins can view service accounts.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `email` | `string` | No |
| `createdAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizations.listServiceAccounts({
  organizationId: "uuid-organizationId",
  page: 1,
});
```

---

#### `getOrganization`

Get an organization
Returns one organization by ID: its name, slug, logo URL, status, member count and timestamps.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizations.getOrganization({
  organizationId: "uuid-organizationId",
});
```

---

#### `getOrganizationBySlug`

Get an organization by slug
Returns one organization by its slug, such as 'my-company': its ID, name, slug, logo URL, status, member count and timestamps. Anyone who may list the organization's projects reads it, a member with no organization role included. No organization with that slug is a 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `slug` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.organizations.getOrganizationBySlug({
  slug: "my-item",
});
```


---

### People

`gc.people` — Approve a segment, List a segment's members, Preview a segment's members, and more.

#### `approveSegment`

Approve a segment
Records that a person reviewed a segment's compiled tree and its preview, and approved it. A segment that is not compiled, or whose compile failed, cannot be approved. Editing the description later clears the approval.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.approveSegment({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
});
```

---

#### `listSegmentMembers`

List a segment's members
Lists every person in the project that a segment's compiled filter matches now, a page at a time, alphabetical by last name. Each row is the same person record the project's people list returns. Membership is evaluated on every read and never stored, so the total always equals the segment's live count. Works before approval. A segment not yet compiled is refused with a conflict.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `source` | `string` | No |
| `title` | `string` | No |
| `department` | `string` | No |
| `locale` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.listSegmentMembers({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
  page: 1,
});
```

---

#### `getSegmentPreview`

Preview a segment's members
Evaluates a segment's compiled tree over live people now and returns the total, how many can be emailed, and a sample of members. Membership is never stored. Works before approval. A segment not yet compiled is refused with a conflict carrying its last compile error.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.getSegmentPreview({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
});
```

---

#### `erasePerson`

Erase a person — sever, scrub, retain
The delete-me flow (artefact-retention-and-scrubbing): runs every app's forget handler while the person still resolves — chat transcripts blanked wholesale, submission values and delivery addresses scrubbed by field type, tenant-authored content untouched — then tombstones the email identifiers (Apollo's rule: deletion without a tombstone is a revolving door) and deletes the person, severing every reference. Every row and every aggregate survives; the only data destroyed is data that could name somebody. The returned ledger row stays pending until every handler reports done; a failed request is visible and safely re-run. One behavior, no settings. Operator-authenticated, so no email confirmation is required on this path.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |

```typescript
const result = await gc.people.erasePerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
});
```

---

#### `setPersonField`

Set a custom field on a person
Merges one key into a person's custom properties, leaving the others as they are. The value is stored as {value, at, source: 'manual'}: a plain value is wrapped, and an envelope read earlier passes through unchanged.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |
| `data` | `{
    key: string;
    value: unknown;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.setPersonField({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
  data: { /* ... */ },
});
```

---

#### `listPersonTimeline`

List a person's timeline
Lists everything one person has done across the project, newest first: pages read, forms submitted, chats, emails received. Includes their anonymous activity from before they were identified. Each entry has a plain-language description and any counts behind it. An erased person's timeline is empty.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.listPersonTimeline({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
  page: 1,
});
```

---

#### `tagPerson`

Tag a person
Adds a free-form tag to a person and returns the person. Tags group people for segments and for gating marketing messages. Adding a tag the person already has changes nothing.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |
| `data` | `{
    tag: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.tagPerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
  data: { /* ... */ },
});
```

---

#### `untagPerson`

Remove a tag from a person
Removes a tag from a person and returns the person. Removing a tag the person does not have changes nothing.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |
| `data` | `{
    tag: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.untagPerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
  data: { /* ... */ },
});
```

---

#### `getPersonPropertyKeys`

List people's property keys
Lists every custom property key on the project's people, with how many people carry it, a few sample values and the sources that wrote it. Shows keys that have drifted apart, such as team_size and company_size.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.getPersonPropertyKeys({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `mergePersonPropertyKeys`

Merge two person property keys
Renames fromKey to toKey on every person carrying it. Where a person has both, the newer value wins, and a moved value records mergedFrom so the rename stays on the record.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `{
    fromKey: string;
    toKey: string;
  }` | Yes |

**Returns:** `Promise<{
    peopleMoved: number;
  }>`

```typescript
const result = await gc.people.mergePersonPropertyKeys({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `getSegment`

Get a segment
Returns one segment: its description, the compiled filter tree, any compile error, and its two gates, compiledAt and approvedAt.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.getSegment({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
});
```

---

#### `updateSegment`

Update a segment
Updates a segment. A new description clears its compilation and approval and queues a recompile for a person to approve again. A rename alone clears neither.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |
| `data` | `{
    name?: string;
    description?: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.updateSegment({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
  data: { /* ... */ },
});
```

---

#### `deleteSegment`

Delete a segment definition
Removes the saved definition and its compilation. Membership is computed, never stored, so deletion touches no person and leaves nothing behind.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `segmentId` | `string` | Yes |

```typescript
const result = await gc.people.deleteSegment({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  segmentId: "uuid-segmentId",
});
```

---

#### `getPerson`

Get a person
Returns one person: name, email address and its subscription state, phone, title, department, status, source, tags, and their CRM company when one is linked.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.getPerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
});
```

---

#### `updatePerson`

Update person
Updates a person. Every field is optional, and only the fields sent change. A changed email replaces the person's email identifier, which starts unsubscribed and unverified because the consent and the checks belonged to the old address; 409 on an email or phone another person already holds, and 409 ERASED_EMAIL on an address whose owner had it erased.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `personId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.updatePerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  personId: "uuid-personId",
  data: { /* ... */ },
});
```

---

#### `getPersonByEmail`

Resolve a person by email address
Looks the address up in the project's identifier table and returns the person it points at. 404 when the address is unknown or unlinked. The lookup is one identifier read — no app hunt, no search.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `email` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.getPersonByEmail({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  email: "value",
});
```

---

#### `identify`

Attach an email address to an anonymous visitor
Attaches an email address to the person behind a browser, finding them or creating them, so everything that browser did before now belongs to a named person. Profile fields are filled in from the traits provided, and existing values are never overwritten. Typing an address does not prove ownership of it, so the address is recorded as claimed rather than verified and grants no access to anything. An address that has asked to be forgotten creates nobody and is treated as if the visitor were still anonymous.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.identify({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `importPeople`

Import people from a file
Adds the people in a CSV, or in a Mailchimp audience export as Mailchimp writes it, in one action. Names, email, phone and tags are taken. A row whose address the project already holds fills that person's blank name or phone and adds its tags, and never changes their subscription. An address erased from the project is skipped, never brought back. Addresses new to the project arrive subscribed only from a subscribed file or a plain list, and only when consented is true; nobody is emailed. dryRun answers the same result and changes nothing. 400 names a file that cannot be read.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.importPeople({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `listErasures`

The deletion ledger, newest first
Every erasure the project has run — the tenant's record that a deletion request was honoured, and the work queue that makes a half-finished one visible: a request stays pending until every app's forget handler reports done, and a failed row shows which handler stopped and why. Rows deliberately identify nobody: no name, no address — the suppression tombstone on the identifier is what blocks a re-add; this only proves the erasure ran.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.listErasures({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `listSegments`

List segments
Lists the project's segments: groups of people described in plain words and compiled by Mind into a filter tree. Membership is evaluated on every read, never stored. Each row shows compiledAt and approvedAt. A segment is a live group of people in the CRM, not an email list.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.listSegments({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `createSegment`

Create a segment
Creates a segment from a plain-language description, which Mind then compiles into a filter tree for a person to approve. A segment is a live group of people in the CRM, not an email list. Names are unique in the project, ignoring case.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `{
    name: string;
    description: string;
  }` | Yes |

```typescript
const result = await gc.people.createSegment({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `listPeople`

List people
Lists the project's people, whether or not a CRM app is installed, alphabetical by last name. Each person has their email address and its subscription state, and their CRM company when one exists.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `source` | `string` | No |
| `title` | `string` | No |
| `department` | `string` | No |
| `locale` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.people.listPeople({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `createPerson`

Create person
Creates a person in the project. Requires firstName and lastName. An email becomes a linked identifier (asserted — typing an address proves nothing about owning it), and email uniqueness is per project: 409 DUPLICATE_EMAIL when another person holds it, 409 ERASED_EMAIL when its owner had it erased, which is the tombstone working and not a fault to retry. Optionally file under a CRM company via companyId.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.people.createPerson({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `track`

Record something a visitor did
Records one thing a visitor did, permanently: who it was, what it concerned, a plain-language description of what happened, and any exact values worth keeping. It works for visitors nobody has named yet — the activity is held against the browser and joins a person later if an email is ever attached to it. The description must not contain personal details such as a name or an address; those live on the person and are looked up when the activity is read.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.people.track({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```


---

### Plans

`gc.plans` — Unarchive a plan, Approve a plan, Archive a plan, and more.

#### `unarchivePlan`

Unarchive a plan
Puts an archived plan back in the default list. Any archived plan can be unarchived, whatever its status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `planId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.unarchivePlan({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  planId: "uuid-planId",
});
```

---

#### `approvePlan`

Approve a plan
Approves a ready Mind plan and starts generating a draft from its draft prompt. A plan not in 'ready' status is refused.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `planId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.approvePlan({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  planId: "uuid-planId",
});
```

---

#### `archivePlan`

Archive a plan
Hides a finished plan from the default list without deleting it; nothing else about it changes. A plan still pending, running or awaiting review is refused, because each has work outstanding, and so is an accepted plan whose draft is not yet finished.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `planId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.archivePlan({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  planId: "uuid-planId",
});
```

---

#### `rejectPlan`

Reject a plan
Rejects a ready Mind plan so it cannot be used to generate a draft.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `planId` | `string` | Yes |
| `data` | `{
    reason?: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.rejectPlan({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  planId: "uuid-planId",
  data: { /* ... */ },
});
```

---

#### `getPlan`

Get a plan and its paper trail
Returns one Mind plan with its stream selection, discovery, plan, design, audit, retry history, and draft prompt and spec.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `planId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.getPlan({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  planId: "uuid-planId",
});
```

---

#### `listPlans`

List Mind plans for a project
Lists a project's Mind plans. A plan is how an idea was prepared for draft generation, with its status, stream, planning and audit artifacts, and the final draft prompt and spec.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `status` | `string` | No |
| `contentType` | `string` | No |
| `targetContentType` | `string` | No |
| `ideaId` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |
| `startedAt` | `string` | No |
| `completedAt` | `string` | No |
| `includeArchived` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.plans.listPlans({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Apps

`gc.projectApps` — Get a project app by slug, Get an app's settings, Update an app's settings, and more.

#### `getProjectAppBySlug`

Get a project app by slug
Returns one app in the project by its slug: the same object a lookup by ID returns, with name, slug, app type, configuration and timestamps.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appSlug` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.getProjectAppBySlug({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appSlug: "my-app",
});
```

---

#### `getAppSettings`

Get an app's settings
Returns an app's settings and the schema of what that app accepts, for any app type. A type with no settings answers 404 NO_APP_SETTINGS, naming the types that have them. Holds the forms app's notifyUserIds, the chat app's escalationEmail and the website app's pageDesign for new pages.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.getAppSettings({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `updateAppSettings`

Update an app's settings
Merges the given keys into an app's settings, checked against that app's schema; an unknown key or a wrong type is a 400 naming it, and keys not sent keep their value. App-level, not one page's, form's or email's. Some keys change the live site: the website's siteName, pageDesign and postDesign republish it, and a design naming a layout, header or footer that prints what a page's save refuses is refused the same way, llmsTxt rewrites its llms.txt, robots.txt, sitemap and feeds but no page, botCheck rebuilds every page showing a form, the chat's showOnWebsite republishes the project's websites, and a kb or developer docs rootUrl moves every page there with no redirect from the old address.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `{
    settings: Record<string, unknown>;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.updateAppSettings({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getProjectApp`

Get a project app by ID
Retrieves the full details of a single app by its unique ID within the specified project. Returns the app's name, slug, app type, configuration settings, and timestamps. The app must belong to the specified project or a 404 error is returned.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.getProjectApp({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `listDeletedProjectApps`

List soft-deleted apps in a project's trash, restorable or permanently deletable
Returns a list of all soft-deleted (trashed) apps within the specified project. These are apps that have been deleted but not yet permanently removed. Each app includes its full details including name, slug, app type, and deletion timestamp. Trashed apps can be restored using the restore endpoint or permanently deleted using the permanent delete endpoint.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `slug` | `string` | No |
| `appType` | `string` | No |
| `isActive` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.listDeletedProjectApps({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `listProjectApps`

List a project's apps
Lists the project's apps, such as website, email, forms, knowledge base, chat, CRM, developer docs and socials, each with its ID, name, slug, type and configuration. The app ID addresses every app-level operation. Trashed apps are not listed.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `slug` | `string` | No |
| `appType` | `string` | No |
| `isActive` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectApps.listProjectApps({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Branding

`gc.projectBranding` — Get a branding profile, List branding profiles, and more.

#### `getProjectBranding`

Get a branding profile
Returns one branding profile: its name, theme colours, fonts, logo URLs, favicon and other styling, with each resolved value marked derived or chosen.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `brandingId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectBranding.getProjectBranding({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  brandingId: "uuid-brandingId",
});
```

---

#### `listProjectBrandings`

List branding profiles
Returns a page of the project's named branding profiles (such as 'Website Brand'), each with its id, name, colours, fonts, logo URLs, favicon and other styling.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdBy` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectBranding.listProjectBrandings({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Domains

`gc.projectDomains` — Get a domain's DNS records, checked, List project domains, and more.

#### `getDomainVerificationInstructions`

Get a domain's DNS records, checked
Returns every DNS record the owner adds at their DNS host for a custom domain: an A record to Giant Context for the domain and, for a bare domain, its www, and the CNAME that lets the HTTPS certificate be issued. Each is looked up in public DNS and marked ok, missing, wrong or unknown, and records at the host that block verification are named, such as an IPv6 record, an old TXT on the certificate name, Cloudflare's proxy or GoDaddy's Parked record. dnsHost names the company hosting the DNS when its nameservers match one Giant Context has a guide for. oneClick, when the host supports Domain Connect, is a link where the owner approves the records instead of copying them. The domain cannot be verified or serve content until its records are in place.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `domainId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectDomains.getDomainVerificationInstructions({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  domainId: "uuid-domainId",
});
```

---

#### `listProjectDomains`

List project domains
Returns every domain across the project's apps, generated and custom, grouped by app with generated and primary ones first. Each has its hostname, verificationStatus (pending_dns, verifying_dns, provisioning_cert, provisioning_map, active, failed or null), whether it is primary, and its app's name and slug.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `appId` | `string` | No |
| `appType` | `string` | No |
| `hostname` | `string` | No |
| `isGenerated` | `string` | No |
| `isPrimary` | `string` | No |
| `isVerified` | `string` | No |
| `verificationStatus` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectDomains.listProjectDomains({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Files

`gc.projectFiles` — Fix a conflict's files to one answer, Restore an item from the file trash, List places where a file is referenced, and more.

#### `fixFileConflict`

Fix a conflict's files to one answer
Settles a conflict by the claim given as right. Only the words of each file that give another answer are rewritten, in its own voice and format: a text file or Word document is edited in place, formatting kept, and a PDF's extracted words are corrected while its pages keep the old ones. A copy of each changed file goes to the trash first, so restoring it undoes the fix. Each changed file is read again, and the conflict goes once none disagrees. A file whose words cannot be found in one place is not changed. Published pages and ready drafts giving another answer have their words corrected in an edit draft, or in the ready draft they are in, with other languages translated again; nothing reaches the site until the draft is accepted. A page whose words cannot be found, or whose save refuses the change, is left as it is and named.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `conflictId` | `string` | Yes |
| `data` | `{
    claimId: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.fixFileConflict({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  conflictId: "uuid-conflictId",
  data: { /* ... */ },
});
```

---

#### `restoreFileTrashItem`

Restore an item from the file trash
Restores a file from the file trash, rebuilt from the snapshot taken when it was deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `itemId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
  }>`

```typescript
const result = await gc.projectFiles.restoreFileTrashItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  itemId: "uuid-itemId",
});
```

---

#### `listFileReferences`

List places where a file is referenced
Lists everything in the project that uses this file: pages, posts, headers, footers, sidebars, dialogs, forms, emails, drafts, branding and more. It shows what deleting or replacing the file would affect.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `type` | `string` | No |
| `id` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.listFileReferences({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
  page: 1,
});
```

---

#### `replaceFileContent`

Replace a file's content
Replaces a file's content with new text, or with new bytes of its own type up to 20 MB: an image, video, recording, PDF, Word or Excel file. A video or recording takes any container of its medium, such as an MP4 for a compressed webm, and the file takes the new type. The file keeps its ID and every reference, and its address moves so no cache serves the old bytes. The old bytes and their embeddings are deleted, the new content is processed as an upload is (dimensions, variants, alt text, title and caption; a transcript; a document's text), and published pages printing the file rebuild.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.replaceFileContent({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
  data: { /* ... */ },
});
```

---

#### `saveFilesFromUrls`

Save files from urls
Saves 1 to 50 files from public https urls, fetched by the server: images, PDF, SVG and video up to 25 MB, at most 3 redirects, public internet addresses only. A transform resizes or converts an image; a url saved before answers its earlier file. Results come in order, each a file or its own error.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.saveFilesFromUrls({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `permanentDeleteFileTrashItem`

Permanently delete a file trash item
Permanently deletes one file from the file trash, with its object in cloud storage. Nothing brings it back, and anything still pointing at the file, such as a page's image, is left referencing something that no longer exists.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `itemId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.projectFiles.permanentDeleteFileTrashItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  itemId: "uuid-itemId",
});
```

---

#### `openFile`

Read a file's content inline
Returns a file's content inline. Text files (Markdown, CSV, JSON, YAML, plain text, HTML, CSS, JS, XML, SVG) come as a string in content, and images (PNG, JPG, GIF, WebP) as base64 in base64Content. Files over 10 MB and other types return 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.openFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
});
```

---

#### `emptyFileTrash`

Empty the file trash
Permanently deletes every file in the file trash, with their objects in cloud storage, including items someone else trashed and may have meant to restore. An age in days limits it to entries older than that. Returns the count of files deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `{
    olderThanDays?: number;
  }` | Yes |

**Returns:** `Promise<{
    success: boolean;
    deletedFiles: number;
  }>`

```typescript
const result = await gc.projectFiles.emptyFileTrash({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `listFileConflicts`

List where the documents disagree
Lists each fact the project's uploaded documents state more than one way, newest first, with a sentence saying what they disagree on. Each conflict holds its claims, each with the documents stating it, when each was last edited and what each says. The claim of the document edited last is in force: every generator reads it as true until the conflict is fixed or a document is deleted or edited. This lists conflicts and changes nothing.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.listFileConflicts({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `getFile`

Get a file's metadata
Returns one file's metadata, not its content: filename, MIME type, size, dimensions, storage URL, alt text and caption.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.getFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
});
```

---

#### `deleteFile`

Delete a file
Soft-deletes a file from the project file manager by moving it to the file trash. The file can be restored from trash before it is permanently deleted. Also removes the file from cloud storage if permanently deleted later.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.projectFiles.deleteFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
});
```

---

#### `updateFile`

Update a file's metadata or privacy
Changes an uploaded file's title, alt text, caption or privacy. Only the fields sent change. A change of privacy moves the file's bytes to the project's other bucket, and how the AI uses the file follows it. Making a file private answers 409 FILE_IN_USE while anything prints it, and 409 FILE_PROCESSING while the file is still being processed: a video or audio file being compressed, or any file whose processing run has not finished. A copy a browser or cache already holds can outlive a change to private.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `fileId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.updateFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  fileId: "uuid-fileId",
  data: { /* ... */ },
});
```

---

#### `searchFiles`

Search files by meaning
Searches project files by meaning and returns the matching files ranked by relevance: id, filename, MIME type and URL, each with the snippet that matched. Each result is a file rather than a passage.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `mimeType` | `string` | No |
| `similarity` | `string` | No |
| `filename` | `string` | No |
| `query` | `string` | Yes |
| `limit` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.searchFiles({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
  query: "search term",
});
```

---

#### `listFileTrash`

List the file trash
Lists the files in the project's file trash, newest first, each with its original metadata and when it was trashed. Items stay until they are restored or purged.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `mimeType` | `string` | No |
| `deletedBy` | `string` | No |
| `deletedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.listFileTrash({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `saveFile`

Save a file from text or image content
Saves a file to the project from text in content, or base64 binary in base64Content, up to 20 MB. Images, PDF, Word and Excel are accepted. Text is embedded for AI search and images are classified, as a console upload does. It is the complete upload path over a tool, in one call.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.saveFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `listFiles`

List a project's files
Lists the files (images, documents, media) uploaded to the project, newest first; sort takes uploadedAt:asc, filename:asc or sizeBytes:desc. mimeType_like=image/ finds every image. inUse=false lists the files nothing uses, each deletable; inUse=true the ones in use.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `isPublic` | `string` | No |
| `mimeType` | `string` | No |
| `inUse` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFiles.listFiles({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Foundation

`gc.projectFoundation` — Remove a document from a foundation tenet, List a document under a foundation tenet, Read a project's foundation, and more.

#### `unlinkProjectFoundation`

Remove a document from a foundation tenet
Removes one document from a tenet, leaving the tenet's other documents and the file itself. A tenet left with none is not written. Removing a document that is not listed is not an error.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `item` | `string` | Yes |
| `fileId` | `string` | Yes |

```typescript
const result = await gc.projectFoundation.unlinkProjectFoundation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  item: "value",
  fileId: "uuid-fileId",
});
```

---

#### `linkProjectFoundation`

List a document under a foundation tenet
Lists one of the project's documents under a tenet, beside any already there. A tenet holds any number of documents and a document can sit under several tenets; listing one twice changes nothing. It must be a PDF, Word or Markdown file. A listed document is in use, so it cannot be moved to the trash until it is removed from every tenet. With keep, a document the platform drafted becomes the person's own, and Mind reads it as their word.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `item` | `string` | Yes |
| `data` | `{
    fileId: string;
    keep?: boolean;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFoundation.linkProjectFoundation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  item: "value",
  data: { /* ... */ },
});
```

---

#### `getProjectFoundation`

Read a project's foundation
Returns the eight tenets a project's marketing stands on (mission, vision, philosophy, audience, positioning, offer, voice and look) in a fixed order, each with its question and the documents the owner listed under it, words included, and the tenets with no document. The documents are the foundation; nothing else is.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectFoundation.getProjectFoundation({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```


---

### Project Legal Documents

`gc.projectLegalDocuments` — Publish a draft project legal document, Get a project legal document by ID, Update a draft project legal document, and more.

#### `publishProjectLegalDocument`

Publish a draft project legal document
Publishes a draft legal document. This cannot be undone: a published document can never be edited or deleted, because users' acceptances point at it. Every enabled locale needs non-empty content first. Earlier versions of the type stay as proof of what earlier users accepted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `documentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectLegalDocuments.publishProjectLegalDocument({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  documentId: "uuid-documentId",
});
```

---

#### `getProjectLegalDocument`

Get a project legal document by ID
Returns a single legal document version for the project, including its localized content map and publish status.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `documentId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectLegalDocuments.getProjectLegalDocument({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  documentId: "uuid-documentId",
});
```

---

#### `updateProjectLegalDocument`

Update a draft project legal document
Updates the localized content of a draft legal document, keyed by locale code. It works only while the document is a draft: a published one is permanent and the database refuses to change it, because the records of who accepted it point at that exact row and would otherwise describe something those people never agreed to. There is no delete for these documents, so correcting a draft in place is the only way to fix a mistake before it goes live, and a published mistake is superseded by a new version rather than edited.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `documentId` | `string` | Yes |
| `data` | `{
    content?: Record<string, unknown>;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectLegalDocuments.updateProjectLegalDocument({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  documentId: "uuid-documentId",
  data: { /* ... */ },
});
```

---

#### `listProjectLegalDocuments`

List project legal documents
Returns a paginated list of legal document versions for the project, including drafts and published versions across all document types (terms of service, privacy policy, acceptable use policy, cookie policy, custom).

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `type` | `string` | No |
| `status` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectLegalDocuments.listProjectLegalDocuments({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `createProjectLegalDocument`

Create a new draft project legal document
Creates a new draft legal document for the project with auto-incremented version per (project, type). type is one of tos, privacy, aup, cookie or custom. Content is a record keyed by locale code, and every locale the project has enabled must hold non-empty content before the document can be published. A published legal document can never be edited or deleted, because the record of who accepted it points at that exact row.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.projectLegalDocuments.createProjectLegalDocument({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```


---

### Project Members

`gc.projectMembers` — Get a project member by ID, List project members, and more.

#### `getProjectMember`

Get a project member by ID
Retrieves the full details of a single project member by their membership ID, including their user profile information, assigned role, and membership metadata.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `memberId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectMembers.getProjectMember({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  memberId: "uuid-memberId",
});
```

---

#### `listProjectMembers`

List project members
Lists the users who are members of the project, with their profile and role.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `role` | `string` | No |
| `title` | `string` | No |
| `userId` | `string` | No |
| `joinedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectMembers.listProjectMembers({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Redirects

`gc.projectRedirects` — Get a project redirect, List project redirects, and more.

#### `getProjectRedirect`

Get a project redirect
Returns one of the project's URL redirects by id, with its fromPath, toPath, status and source.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `redirectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectRedirects.getProjectRedirect({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  redirectId: "uuid-redirectId",
});
```

---

#### `listProjectRedirects`

List project redirects
Returns a paginated list of the project's URL redirects, which every host of the project answers. Each maps an old path (fromPath) to the current path (toPath) with a status (301 or 308) and a source: auto (recorded when a page, post, article or doc changed slug) or manual (added by hand).

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `source` | `string` | No |
| `status` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectRedirects.listProjectRedirects({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Trash

`gc.projectTrash` — Restore a trash batch, Restore a project trash item, Get a project trash item, and more.

#### `restoreProjectTrashBatch`

Restore a trash batch
Restores every project trash entry that shares a batch ID. Every file removed in one bulk delete shares one batch.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `batchId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectTrash.restoreProjectTrashBatch({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  batchId: "uuid-batchId",
});
```

---

#### `restoreProjectTrashItem`

Restore a project trash item
Restores one item from the project trash to where it was, and returns its entity type, entity ID and app ID.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `trashId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectTrash.restoreProjectTrashItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  trashId: "uuid-trashId",
});
```

---

#### `getProjectTrashItem`

Get a project trash item
Returns one item in the project trash: its entity type, entity ID, name, when it was deleted, and the stored snapshot of its data.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `trashId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectTrash.getProjectTrashItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  trashId: "uuid-trashId",
});
```

---

#### `permanentDeleteProjectTrashItem`

Permanently delete a project trash item
Permanently deletes one item from the project trash, and for a file item its stored file too. This cannot be undone.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `trashId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.projectTrash.permanentDeleteProjectTrashItem({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  trashId: "uuid-trashId",
});
```

---

#### `listProjectTrash`

List the project trash
Lists everything deleted across the project, such as pages, posts, files and forms, with each item's metadata, when it was deleted and who deleted it. This is the project trash, separate from the file trash.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `entityType` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectTrash.listProjectTrash({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `emptyProjectTrash`

Empty the project trash
Permanently deletes every item in the project trash, including items other people trashed and may mean to restore, and the stored files of file items. This cannot be undone. Only someone who may manage the project empties it. Returns how many items were deleted.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<{
    deletedCount: number;
  }>`

```typescript
const result = await gc.projectTrash.emptyProjectTrash({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```


---

### Project Vars

`gc.projectVars` — Read a variable, Change a variable, Remove a variable, and more.

#### `getProjectVar`

Read a variable
Returns a single variable by id. Values are public — they render into pages anyone can load.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `varId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectVars.getProjectVar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  varId: "uuid-varId",
});
```

---

#### `updateProjectVar`

Change a variable
Replaces a variable's value, and its type when given; a value that does not fit its type is refused with 400. Every published page that prints the variable is rebuilt with the new value. The name itself is not editable — renaming would break the pages printing the old name without telling anyone. Values are public: they render into pages anyone can load, so they must never hold credentials, and a request to remember a credential should be refused rather than stored here.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `varId` | `string` | Yes |
| `data` | `{
    value: string;
    type?: unknown;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectVars.updateProjectVar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  varId: "uuid-varId",
  data: { /* ... */ },
});
```

---

#### `deleteProjectVar`

Remove a variable
Moves a variable to the project trash, where restoreProjectTrashItem puts it back. One a published page still prints cannot be deleted: the request is refused with 409 and the message names every page, article or doc that prints it, so it can be removed from them first. This is the same protection a file in use already has.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `varId` | `string` | Yes |

```typescript
const result = await gc.projectVars.deleteProjectVar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  varId: "uuid-varId",
});
```

---

#### `listProjectVars`

List a project's variables
Returns every variable defined for the project, each with its type. They are the rows of the project-wide collection `vars`, printed from content as {{ vars.name }} and resolved when a page compiles, so that a value lives in one place rather than being copied into each page that needs it. All values are public.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectVars.listProjectVars({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `createProjectVar`

Define a variable
Creates a variable every page, email and section can print as {{ vars.name }}, typed text unless given another type; a value that does not fit its type is refused with 400. Values are public — they render into pages anyone can load — so they must never hold credentials: an API key, password, token or private URL stored here is published. If you were asked to remember a credential, refuse and say this is not a secret store. A name may be defined once per project.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.projectVars.createProjectVar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```


---

### Project Well-Known Files

`gc.projectWellKnownFiles` — Get a project well-known file, List project well-known files, and more.

#### `getProjectWellKnownFile`

Get a project well-known file
Returns one of the files the project's hosts answer at /.well-known/<name>, by id, with its name, the text served and the type it is served as.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `wellKnownFileId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectWellKnownFiles.getProjectWellKnownFile({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  wellKnownFileId: "uuid-wellKnownFileId",
});
```

---

#### `listProjectWellKnownFiles`

List project well-known files
Returns a paginated list of the files every host of the project answers at /.well-known/<name>, which is how a service such as the MCP registry, Apple, Android or Bluesky checks that a domain belongs to the project. Each carries its name, the text served and the type it is served as.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectWellKnownFiles.listProjectWellKnownFiles({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```


---

### Project Workflows

`gc.projectWorkflows` — Get a workflow run, Dismiss a workflow run, List workflow runs, and more.

#### `getWorkflowRun`

Get a workflow run
A project run with its tasks and their steps. Each task carries its attempt, most attempts and last error; each step its attempt and duration. A waiting or running run says the steps done, expected and waited on. Its failures name each step that died, by path through its child runs, with what it was working on and its error.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `runId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectWorkflows.getWorkflowRun({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  runId: "uuid-runId",
});
```

---

#### `dismissWorkflowRun`

Dismiss a workflow run
Soft-hide a run from the default list view. The run itself is preserved for audit and can still be fetched by ID or listed with includeDismissed=true.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `runId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
  }>`

```typescript
const result = await gc.projectWorkflows.dismissWorkflowRun({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  runId: "uuid-runId",
});
```

---

#### `listWorkflowRuns`

List workflow runs
The project's workflow runs, a page at a time: each publish, import, translation and other run, with its status (pending, running, succeeded, failed or cancelled), its error, its task counts and, while it waits or runs, how far along it is. Dismissed runs are left out unless asked for.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `type` | `string` | No |
| `createdAt` | `string` | No |
| `startedAt` | `string` | No |
| `completedAt` | `string` | No |
| `includeDismissed` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projectWorkflows.listWorkflowRuns({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `createWorkflowRun`

Start a workflow run
Starts a run of a workflow a person may start: `onboarding-migrate`, which imports a site's pages into the project's files and its look into the project's branding, `onboarding-rebuild`, which then rebuilds those pages into the project's website, or `save-link`, which saves one web page's words into the project's files as context Mind reads. A rebuilt page whose address the website already holds waits as a draft over it or is left as it is, never replaced. Into a website that already holds content of its own, the look is taken and what is new published only when the input asks. A type that is not one of those is refused.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.projectWorkflows.createWorkflowRun({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `dismissFinishedWorkflowRuns`

Dismiss every finished workflow run
Soft-hides every succeeded, failed or cancelled run of the project from the default list view, and answers how many. Runs still pending or running stay. Each run is preserved for audit and can still be fetched by ID or listed with includeDismissed=true.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<{
    dismissed: number;
  }>`

```typescript
const result = await gc.projectWorkflows.dismissFinishedWorkflowRuns({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```


---

### Projects

`gc.projects` — Apply Mind cleanup to finished work, Get a project by slug, Search project knowledge, and more.

#### `cleanUpMind`

Apply Mind cleanup to finished work
Archives every finished idea, plan and draft in the project, applying its Mind cleanup setting to work that finished before the setting was on. Nothing is deleted and each row can be unarchived. Returns how many were archived. Does nothing when mindCleanup is 'off'.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<{
    archived: number;
    deleted: number;
  }>`

```typescript
const result = await gc.projects.cleanUpMind({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `getProjectBySlug`

Get a project by slug
Returns one project in the organization by its slug: the same object a lookup by ID returns, with name, slug, description, settings and timestamps.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectSlug` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projects.getProjectBySlug({
  organizationId: "uuid-organizationId",
  projectSlug: "my-project",
});
```

---

#### `searchSources`

Search project knowledge
Semantic search across all project knowledge — files, pages, posts, KB articles, developer docs, SDK methods, emails, and private CRM data. Returns the most relevant text chunks, ranked by meaning and matching words together, with sourceType and sourceId citations.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `sourceType` | `string` | No |
| `sourceId` | `string` | No |
| `similarity` | `string` | No |
| `query` | `string` | Yes |
| `limit` | `string` | No |
| `sourceTypes` | `string[]` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projects.searchSources({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
  query: "search term",
});
```

---

#### `listProjectUrls`

List published content paths
Returns the resolved relative URL of every published document across the project's apps (pages, posts, articles and more), with its name, path, the host it is read at, type and SEO metadata, for building links, menus and navigation. A knowledge base or developer portal on its own domain has its own host, and its paths start at `/` there.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `app` | `string` | No |
| `type` | `string` | No |
| `id` | `string` | No |
| `path` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projects.listProjectUrls({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  page: 1,
});
```

---

#### `getProject`

Get a project
Returns one project in the organization: its name, slug, description, settings and timestamps. A project in another organization is a 404.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projects.getProject({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
});
```

---

#### `listProjects`

List projects
Lists the organization's projects, which hold its apps, brandings and domains. Each has its ID, name, slug, description and timestamps, and canAddFiles, whether the caller may add files to it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `slug` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.projects.listProjects({
  organizationId: "uuid-organizationId",
  page: 1,
});
```


---

### Socials

`gc.socials` — Forget a stranger's social account, Publish a social post, Draft a social post from a brief, and more.

#### `forgetSocialEngagementAccount`

Forget a stranger's social account
For a person who asks to be forgotten by a social app's connected accounts. Every reply, mention, like, repost, quote and follow that this app recorded from the account loses the account's profile and the post it sent, and an idea made from one of its replies or mentions loses its handle and its words. The events themselves stay, so engagement counts do not change. Nothing is asked of the platform, and what the account posted there stays there.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `{
    account: string;
  }` | Yes |

**Returns:** `Promise<{
    forgotten: number;
  }>`

```typescript
const result = await gc.socials.forgetSocialEngagementAccount({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `publishSocialPost`

Publish a social post
Sends a post to each enabled destination. Each gets an outcome: published with a permalink, refused, unavailable, or indeterminate when no answer came. An indeterminate one must not be retried blindly: a retry can publish twice, as no platform takes an idempotency key. publishTargetIds retries only those; a published one is not re-sent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `postId` | `string` | Yes |
| `data` | `{
    publishTargetIds?: Array<string>;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.socials.publishSocialPost({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  postId: "uuid-postId",
  data: { /* ... */ },
});
```

---

#### `draftSocialPost`

Draft a social post from a brief
Writes one post from a paragraph and fits a variant to every chosen destination, each inside that platform's declared limit. Creating never publishes. Refuses with 422 a send time when a destination's text, pictures or link would break that platform's limit, naming the destination; a draft with no send time is saved as it is.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.socials.draftSocialPost({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `replaceSocialPublishTargetCredentials`

Replace a publish target's credential
Replaces a destination's whole credential with the fields given, after the platform accepts them; a refused credential is a 400 and the stored one stands. The stored value cannot be read back, so there is no partial edit, and rotating on the platform's side means pasting the new value here.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `targetId` | `string` | Yes |
| `data` | `{
    credentials: Record<string, unknown>;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.socials.replaceSocialPublishTargetCredentials({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  targetId: "uuid-targetId",
  data: { /* ... */ },
});
```

---

#### `getSocialPublishTarget`

Get a publish target
Returns one destination this app can post to. The sealed credential is no part of the response and no route exposes it; what is readable is whether one is present, the non-secret hint its driver declared, and when it was last used.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `targetId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.socials.getSocialPublishTarget({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  targetId: "uuid-targetId",
});
```

---

#### `updateSocialPublishTarget`

Update a publish target
Renames a destination, enables or disables it, or changes its voice. It does not change the destination's credential.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `targetId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.socials.updateSocialPublishTarget({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  targetId: "uuid-targetId",
  data: { /* ... */ },
});
```

---

#### `listSocialPublishTargets`

List publish targets
Returns the destinations this app can post to: a platform, a label, and whether a credential is sealed into it. A credential is write-only and never returned, so changing one means pasting it again. These are not the social links a site displays.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `platform` | `string` | No |
| `enabled` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.socials.listSocialPublishTargets({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```


---

### Website

`gc.website` — Ask search engines to recrawl content, Get the one seeded blog archive page, Update the website blog archive page's title, slug, SEO, excerpt, tags, images and shell, and more.

#### `submitContentToSearchEngines`

Ask search engines to recrawl content
Submits a published document's URL to search engines that take instant indexing, and nudges the rest to re-read the sitemap. Publishing and editing already submit. Repeats for one URL within five minutes collapse into one. submitted: false means no public URL: a draft, or no verified domain.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<{
    submitted: boolean;
    reason?: string;
  }>`

```typescript
const result = await gc.website.submitContentToSearchEngines({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteBlogPage`

Get the one seeded blog archive page
Returns the site's blog archive page in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteBlogPage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `updateWebsiteBlogPageMeta`

Update the website blog archive page's title, slug, SEO, excerpt, tags, images and shell
Updates the page fields of the website blog archive page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is the path every post sits under: a new one moves the archive and every post to it, takes the old addresses down and publishes the site again. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsiteBlogPageMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteConsentSettings`

Get a site's cookie consent settings
Returns the site's cookie consent settings: banner text, consent categories, policy links and GDPR/CCPA options.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteConsentSettings({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `getWebsiteDialog`

Get one dialog with its markup and copy
Returns one dialog by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `dialogId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteDialog({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  dialogId: "uuid-dialogId",
});
```

---

#### `deleteWebsiteDialog`

Delete dialog
Moves a website dialog to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `dialogId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsiteDialog({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  dialogId: "uuid-dialogId",
});
```

---

#### `listWebsiteDialogs`

List popup dialogs (modals, banners, slide-ins) in a site, A to Z by name
Returns a list of all popup dialogs configured for this website app. Dialogs are used for modals, popups, banners, and slide-ins.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteDialogs({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsiteDialog`

Create a popup dialog, empty or holding its markup; nothing shows it until a link opens it
Creates a new popup dialog for this website app. A dialog does not appear on its own: it opens from a button or link pointing at 'dialog:{dialogId}', using the id this call returns. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. It holds only its content: its width, close button and position are settings of the dialog section that places it on a page, and a dialog only a link opens wears that section's default frame. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsiteDialog({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteCustomDomain`

Get a site's custom domain
Returns one custom domain: hostname, verification token, and whether it is verified, generated, primary and the site's home. It carries no SSL status and no DNS records.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `domainId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteCustomDomain({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  domainId: "uuid-domainId",
});
```

---

#### `listWebsiteCustomDomains`

List a site's custom domains
Lists a site's custom domains, each with its hostname, verification token, and whether it is verified, generated, primary and the site's home. No SSL status or DNS records are returned. The primary domain comes first unless a sort is asked for.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `isPrimary` | `string` | No |
| `isVerified` | `string` | No |
| `isGenerated` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteCustomDomains({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `getWebsiteFooter`

Get one website footer with its markup and copy
Returns one website footer by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `footerId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  footerId: "uuid-footerId",
});
```

---

#### `deleteWebsiteFooter`

Delete website footer
Moves a website footer component to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `footerId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsiteFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  footerId: "uuid-footerId",
});
```

---

#### `listWebsiteFooters`

List a site's footers A to Z by name, each with its markup unless lite
Returns a list of all footer components for this website app. Footers are reusable layout sections displayed at the bottom of pages.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteFooters({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsiteFooter`

Create a reusable website footer, empty or holding its markup
Creates a new footer for this website app. A page wears the footer it names, else the site's default, else its layout's. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsiteFooter({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteHeader`

Get one website header with its markup and copy
Returns one website header by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `headerId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  headerId: "uuid-headerId",
});
```

---

#### `deleteWebsiteHeader`

Delete website header
Moves a website header component to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `headerId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsiteHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  headerId: "uuid-headerId",
});
```

---

#### `listWebsiteHeaders`

List a site's headers A to Z by name, each with its markup unless lite
Returns a list of all header components for this website app. Headers are reusable navigation/branding sections displayed at the top of pages.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteHeaders({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsiteHeader`

Create a reusable website header, empty or holding its markup
Creates a new header for this website app. A page wears the header it names, else the site's default, else its layout's. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsiteHeader({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteLanding`

Get the one seeded page at the site root
Returns the page at the site root in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteLanding({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `updateWebsiteLandingMeta`

Update the website landing page's title, SEO, excerpt, tags, images and shell
Updates the page fields of the website landing page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is its address and cannot change, though sending the slug it has is accepted. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsiteLandingMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteLayout`

Get one layout with its markup and copy
Returns one layout by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `layoutId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteLayout({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  layoutId: "uuid-layoutId",
});
```

---

#### `deleteWebsiteLayout`

Delete website layout
Moves a website page layout to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `layoutId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsiteLayout({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  layoutId: "uuid-layoutId",
});
```

---

#### `listWebsiteLayouts`

List page layouts available when creating a page, A to Z by name
Returns a list of all page layouts for this website app. Layouts are the reusable frames pages and posts share.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteLayouts({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsiteLayout`

Create a layout, empty or holding its markup; pages set layoutId to wear it
Creates a new page layout for this website app: the frame pages and posts share, applied by setting layoutId on the page or post. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty, unless `forItems` starts it as a layout a collection's items are published through. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsiteLayout({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteNotFoundPage`

Get the one seeded not found page
Returns the site's not found page in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteNotFoundPage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `updateWebsiteNotFoundPageMeta`

Update the website not-found page's title, SEO, excerpt, tags, images and shell
Updates the page fields of the website not-found page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is its address and cannot change, though sending the slug it has is accepted. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsiteNotFoundPageMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsitePage`

Get one page with its markup, copy, page fields and shell
Returns one website page by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties` (its author and publish date). Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `pageId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsitePage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  pageId: "uuid-pageId",
});
```

---

#### `deleteWebsitePage`

Delete website page
Soft-deletes a website page by moving it to the project trash. Can be restored from trash later.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `pageId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsitePage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  pageId: "uuid-pageId",
});
```

---

#### `updateWebsitePageMeta`

Update a website page's title, slug, SEO, excerpt, tags, images and shell
Updates the page fields of a website page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. A published page whose slug changes keeps a redirect from its old address. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `pageId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsitePageMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  pageId: "uuid-pageId",
  data: { /* ... */ },
});
```

---

#### `listWebsitePages`

List a site's pages with slug, live URL and publish status, A to Z by name
Returns a list of all pages for this website app. Each page includes its title, slug, live URL, publish status, SEO metadata, and its layout, header and footer ids.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `slug` | `string` | No |
| `isListed` | `string` | No |
| `layoutId` | `string` | No |
| `headerId` | `string` | No |
| `footerId` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsitePages({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsitePage`

Create a page, empty or holding its markup; status defaults to published, live at once
Creates a new website page. name and slug are both required: name is the page title, and the slug is the URL segment, which must be unique within the app or the call fails with a 409. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. layoutId attaches a layout, which is how a page gets a header and footer. SEO metadata and header and footer references are optional. status defaults to published, so a page created without it is live at once. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsitePage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsitePost`

Get one blog post with its markup, copy, page fields and shell
Returns one blog post by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties` (its author and publish date). Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `postId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsitePost({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  postId: "uuid-postId",
});
```

---

#### `deleteWebsitePost`

Delete blog post
Soft-deletes a blog post by moving it to the project trash. Can be restored from trash later.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `postId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsitePost({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  postId: "uuid-postId",
});
```

---

#### `updateWebsitePostMeta`

Update a blog post's title, slug, SEO, excerpt, tags, images and shell
Updates the page fields of a blog post, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside, its byline and its publish date. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. A published post whose slug changes keeps a redirect from its old address. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `postId` | `string` | Yes |
| `data` | `object` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsitePostMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  postId: "uuid-postId",
  data: { /* ... */ },
});
```

---

#### `listWebsitePosts`

List blog posts in a site, newest first, with author, tags and status
Returns a paginated list of all blog posts for this website app. Each post includes title, slug, excerpt, publish status, author, tags, and featured image.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `status` | `string` | No |
| `slug` | `string` | No |
| `isListed` | `string` | No |
| `authorId` | `string` | No |
| `authorName` | `string` | No |
| `publishDate` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsitePosts({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsitePost`

Create a blog post, empty or holding its markup; status defaults to draft
Creates a new blog post. name and slug are both required: name is the title, and the slug is the URL segment, which must be unique within the app or the call fails with a 409. status defaults to draft. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. featuredImageUrl takes a file reference (file:{uuid}) rather than a resolved URL, which keeps the image tracked as in-use so it cannot be deleted out from under the post, and publishDate is what the blog orders by. layoutId, headerId and footerId bind the shell the post renders inside, and omitting them inherits the app default. Excerpt, tags, author name, featured image, publish date and SEO metadata are all optional here. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsitePost({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteSidebar`

Get one sidebar with its markup and copy
Returns one sidebar by ID in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the forms and dialogs its markup names and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `sidebarId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteSidebar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  sidebarId: "uuid-sidebarId",
});
```

---

#### `deleteWebsiteSidebar`

Delete website sidebar
Moves a website sidebar component to the project trash. It stops being served at once and can be restored from the trash afterwards, so this is recoverable rather than permanent.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `sidebarId` | `string` | Yes |

**Returns:** `Promise<{
    success: boolean;
    message?: string;
  }>`

```typescript
const result = await gc.website.deleteWebsiteSidebar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  sidebarId: "uuid-sidebarId",
});
```

---

#### `listWebsiteSidebars`

List a site's sidebars A to Z by name, each with its markup unless lite
Returns a list of all sidebar components for this website app. Sidebars are reusable layout sections displayed alongside page content.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `name` | `string` | No |
| `createdAt` | `string` | No |
| `updatedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteSidebars({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `createWebsiteSidebar`

Create a reusable sidebar, empty or holding its markup
Creates a new sidebar for this website app. A sidebar is a shared component, created once and referenced rather than rebuilt per page. `html` and `locales` create it holding its document, written as a save writes them. The markup is Liquid in which each section is an element naming its library type in `data-gc-section`, with its settings and rows written into the markup and each word written as `{{ 'key' | t }}`; `locales` is the text behind those keys. Without them it starts empty. A document created naming a key with no words in a language the project serves is refused, and so is one that would go live printing an undefined variable, a field its data does not have, a private file or a private collection, before anything is created; each refusal is a 400 naming what it found.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |

```typescript
const result = await gc.website.createWebsiteSidebar({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `getWebsiteSignInPage`

Get the one seeded sign-in page
Returns the site's sign-in page in the envelope every canvas document answers: `html` (its markup, a data-gc-id on every element and each word written as `{{ 'key' | t }}`) and `locales` (every word in every language), its ids, name, draft and timestamps, its page fields (its own layout, header and footer ids, slug, title, status, publish dates, SEO, listing, excerpt, tags, featured image, background and viewer sign-in), and what only its type has in `properties`. Beside it, by reference (contentType, id and name): the layout, header, footer and sidebar it is published inside, the forms and dialogs its markup names, and the collections it reads (fields and count). `style` is the site's theme.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteSignInPage({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `updateWebsiteSignInPageMeta`

Update the website sign-in page's title, SEO, excerpt, tags, images and shell
Updates the page fields of the website sign-in page, which every page type takes under the same names: title, slug, SEO title, description, image and noindex, excerpt, tags, featured image, background colour, and the layout, header and footer it renders inside. Only the fields you send are changed. Title, excerpt and the SEO title and description each take one string or a locale-keyed map. featuredImageUrl and seo.image take a file reference (file:{uuid}), which keeps the file recorded as in use. Its slug is its address and cannot change, though sending the slug it has is accepted. Cannot change its content, status or who can read it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `object` | Yes |
| `draftId` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.updateWebsiteSignInPageMeta({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

---

#### `listWebsiteTags`

List a site's tags
Lists every tag in use across the site's pages and posts.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `tag` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteTags({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `getWebsiteTrackingSettings`

Get a site's tracking settings
Returns the site's tracking settings: its tag manager container ID, the only one there is.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteTrackingSettings({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `getWebsiteUrls`

Get existing page slugs and each page's layout, to avoid duplicate slugs
Returns existing page slugs (to avoid duplicate URLs) and per-page entries with the layout each page uses (the builder's peer-usage signal for layout selection).

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteUrls({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `getWebsiteViewerApple`

Get a site's Apple sign-in state
Returns whether this site's readers can sign in with Apple, read from Identity Platform, so a provider removed elsewhere shows as absent. Also says whether the platform has an Apple configuration to offer at all.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<{
    offered: boolean;
    available: boolean;
  }>`

```typescript
const result = await gc.website.getWebsiteViewerApple({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `getWebsiteViewerAuth`

Get a site's viewer sign-in settings
Returns whether viewer sign-in is on for this site and the identity tenant that holds its viewers. The tenant ID is not a secret.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteViewerAuth({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `getWebsiteViewerSso`

Get a site's viewer SSO providers
Returns the SAML and OIDC providers on this site's viewer tenant, read from Identity Platform, so a stored provider that no longer resolves shows as absent. No client secret is returned; Identity Platform holds it.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.getWebsiteViewerSso({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
});
```

---

#### `removeWebsiteViewer`

Remove a website viewer
Deletes the viewer's account in the site's identity tenant. The person record stays, with any contact, subscriber or lead history. A session already open keeps reading until its token expires, within the hour. Re-inviting the address creates a new account.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `uid` | `string` | Yes |

**Returns:** `Promise<{
    uid: string;
  }>`

```typescript
const result = await gc.website.removeWebsiteViewer({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  uid: "value",
});
```

---

#### `listWebsiteViewers`

List website viewers
Lists the site's viewers: the people who can read its sign-in-only pages and posts, each linked to their CRM person. An invitation not yet followed has hasSignedIn false. lastActivityAt spans the whole project. A site with viewer sign-in off returns an empty list.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `page` | `string` | No |
| `pageSize` | `string` | No |
| `lite` | `string` | No |
| `sort` | `string` | No |
| `search` | `string` | No |
| `signedInAt` | `string` | No |
| `invitedAt` | `string` | No |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.listWebsiteViewers({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  page: 1,
});
```

---

#### `inviteWebsiteViewer`

Invite a website viewer
Creates a viewer account and emails a sign-in link that works once, for about an hour. A viewer can read every sign-in-only page on this site and nothing else. The address becomes a CRM person at once. Refused when viewer sign-in is off or the address has asked to be forgotten.

| Parameter | Type | Required |
|-----------|------|----------|
| `organizationId` | `string` | Yes |
| `projectId` | `string` | Yes |
| `appId` | `string` | Yes |
| `data` | `{
    email: string;
  }` | Yes |

**Returns:** `Promise<object>`

```typescript
const result = await gc.website.inviteWebsiteViewer({
  organizationId: "uuid-organizationId",
  projectId: "uuid-projectId",
  appId: "uuid-appId",
  data: { /* ... */ },
});
```

<!-- API_REFERENCE_END -->

## Requirements

- Node.js 18+
- TypeScript 4.9+ (optional but recommended)

## License

MIT
