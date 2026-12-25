// src/index.ts
var GiantContextError = class extends Error {
  status;
  body;
  constructor(status, body) {
    super(`HTTP ${status}: ${body}`);
    this.name = "GiantContextError";
    this.status = status;
    this.body = body;
  }
};
var BaseResource = class {
  constructor(client) {
    this.client = client;
  }
  client;
  async request(url, options) {
    return this.client.request(url, options);
  }
  cleanParams(params) {
    return Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v !== void 0)
    );
  }
};
var APIKeysResource = class extends BaseResource {
  /**
   * List your own API keys across organizations; never returns the secret value
   * @method GET /me/api-keys
   */
  listMyApiKeys = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    name,
    organizationId
  }) => {
    const endpoint = `/me/api-keys`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      organizationId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List all API keys in an organization; metadata only, no secret values
   * @method GET /organizations/{organizationId}/api-keys
   */
  listOrganizationApiKeys = async ({
    organizationId,
    page,
    pageSize,
    lite,
    sort,
    search,
    name,
    userId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/api-keys`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      userId
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var AnalyticsResource = class extends BaseResource {
  /**
   * Run an analytics report
   * @method GET /organizations/{organizationId}/analytics/reports
   */
  getAnalyticsReport = async ({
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
    platform,
    project,
    projectSlug,
    rating,
    region,
    resource,
    resourceType,
    role,
    source,
    sourceType,
    status,
    statusCode,
    tag,
    template,
    type,
    writer
  }) => {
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
      platform,
      project,
      projectSlug,
      rating,
      region,
      resource,
      resourceType,
      role,
      source,
      sourceType,
      status,
      statusCode,
      tag,
      template,
      type,
      writer
    });
    return this.request(_endpoint, { method: "GET", params });
  };
};
var AppMembersResource = class extends BaseResource {
  /**
   * Get an app member by ID
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members/{memberId}
   */
  getAppMember = async ({
    organizationId,
    projectId,
    appId,
    memberId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/members/${encodeURIComponent(String(memberId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List an app's members
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/members
   */
  listAppMembers = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    role
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/members`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      role
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var BugReportsResource = class extends BaseResource {
  /**
   * List bug reports you filed, with severity, status and GitHub issue link
   * @method GET /me/bug-reports
   */
  listMyBugReports = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    status,
    severity,
    source,
    reportCount,
    createdAt
  }) => {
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
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List comments for a bug report
   * @method GET /me/bug-reports/{bugReportId}/comments
   */
  listBugReportComments = async ({
    bugReportId,
    page,
    pageSize,
    lite,
    sort,
    search,
    author,
    source,
    createdAt
  }) => {
    const endpoint = `/me/bug-reports/${encodeURIComponent(String(bugReportId))}/comments`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      author,
      source,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var BuilderResource = class extends BaseResource {
  /**
   * Delete an element from a document
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/delete
   */
  deleteElement = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/delete`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Add an element to a document
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/insert
   */
  insertElement = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/insert`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Change an element's attributes or words
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/update
   */
  updateElement = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/update`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Move an element within its document
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/elements/move
   */
  moveElement = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/elements/move`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Set content visibility
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/visibility
   */
  setContentVisibility = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/visibility`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Unpublish content
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/unpublish
   */
  unpublishContent = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/unpublish`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * List document kinds and their fields
   * @method GET /organizations/{organizationId}/projects/{projectId}/content/register
   */
  getContentRegister = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/register`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get a document's outline
   * @method GET /organizations/{organizationId}/projects/{projectId}/content/outline
   */
  getContentOutline = async ({
    organizationId,
    projectId,
    contentType,
    contentId,
    elementId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/outline`;
    const params = this.cleanParams({ contentType, contentId, elementId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Publish content
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/publish
   */
  publishContent = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/publish`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Find a string or a block type inside content
   * @method GET /organizations/{organizationId}/projects/{projectId}/content/search
   */
  searchContent = async ({
    organizationId,
    projectId,
    query,
    blockTypes,
    contentTypes,
    status,
    limit
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/search`;
    const params = this.cleanParams({
      query,
      blockTypes,
      contentTypes,
      status,
      limit
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List an app's documents of one kind
   * @method GET /organizations/{organizationId}/projects/{projectId}/content/list
   */
  listContents = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    contentType,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/list`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      contentType,
      appId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Read a document's words as Markdown
   * @method GET /organizations/{organizationId}/projects/{projectId}/content/text
   */
  getContentText = async ({
    organizationId,
    projectId,
    contentType,
    contentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/text`;
    const params = this.cleanParams({ contentType, contentId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get a document to edit
   * @method GET /organizations/{organizationId}/projects/{projectId}/content
   */
  getContent = async ({
    organizationId,
    projectId,
    contentType,
    contentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
    const params = this.cleanParams({ contentType, contentId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a document of any kind
   * @method POST /organizations/{organizationId}/projects/{projectId}/content
   */
  createContent = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Replace a document's whole markup
   * @method PUT /organizations/{organizationId}/projects/{projectId}/content
   */
  updateContent = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
    return this.request(endpoint, {
      method: "PUT",
      data
    });
  };
  /**
   * Delete a document
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/content
   */
  deleteContent = async ({
    organizationId,
    projectId,
    contentType,
    contentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
    const params = this.cleanParams({ contentType, contentId });
    return this.request(endpoint, { method: "DELETE", params });
  };
  /**
   * Change a document's fields
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/content
   */
  updateContentMeta = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content`;
    return this.request(endpoint, {
      method: "PATCH",
      data
    });
  };
};
var CRMResource = class extends BaseResource {
  /**
   * Get a CRM activity
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities/{activityId}
   */
  getCrmActivity = async ({
    organizationId,
    projectId,
    appId,
    activityId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities/${encodeURIComponent(String(activityId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List a CRM app's activities
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
   */
  listCrmActivities = async ({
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
    writtenBy,
    createdAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      contactId,
      companyId,
      writtenBy,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Log a CRM activity
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/activities
   */
  logCrmActivity = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/activities`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * List a company's CRM activities
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/activities
   */
  listCrmCompanyActivities = async ({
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
    contactId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}/activities`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      writtenBy,
      contactId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List a company's CRM contacts
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/contacts
   */
  listCrmCompanyContacts = async ({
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
    department
  }) => {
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
      department
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List the activity of a company's people
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}/edges
   */
  listCrmCompanyTimeline = async ({
    organizationId,
    projectId,
    appId,
    companyId,
    page,
    pageSize,
    lite
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}/edges`;
    const params = this.cleanParams({ page, pageSize, lite });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get a CRM company
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies/{companyId}
   */
  getCrmCompany = async ({
    organizationId,
    projectId,
    appId,
    companyId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/crm/${encodeURIComponent(String(appId))}/companies/${encodeURIComponent(String(companyId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List CRM companies
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/crm/{appId}/companies
   */
  listCrmCompanies = async ({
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
    website
  }) => {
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
      website
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ChatResource = class extends BaseResource {
  /**
   * Get a chat conversation
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}
   */
  getChatConversation = async ({
    organizationId,
    projectId,
    appId,
    conversationId,
    cursor,
    cursorId,
    direction,
    limit
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}`;
    const params = this.cleanParams({ cursor, cursorId, direction, limit });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Reply into a chat conversation as a human operator
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/reply
   */
  replyToChatConversation = async ({
    organizationId,
    projectId,
    appId,
    conversationId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/reply`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Take over a chat conversation from the AI
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
   */
  takeOverChatConversation = async ({
    organizationId,
    projectId,
    appId,
    conversationId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/takeover`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Release a chat conversation back to the AI
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/takeover
   */
  releaseChatConversation = async ({
    organizationId,
    projectId,
    appId,
    conversationId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/takeover`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Get a chat visitor's activity trail
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations/{conversationId}/timeline
   */
  getChatConversationTimeline = async ({
    organizationId,
    projectId,
    appId,
    conversationId,
    page,
    pageSize,
    lite,
    limit
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations/${encodeURIComponent(String(conversationId))}/timeline`;
    const params = this.cleanParams({ page, pageSize, lite, limit });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List chat conversations
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/conversations
   */
  listChatConversations = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    visitorId,
    userId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/conversations`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      visitorId,
      userId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get the chat a chat app shows on a site
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/document
   */
  getChatDocument = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/document`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List chat escalations
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/chat/{appId}/escalations
   */
  listChatEscalations = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    status,
    visitorEmail
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/chat/${encodeURIComponent(String(appId))}/escalations`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      status,
      visitorEmail
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var CollectionsResource = class extends BaseResource {
  /**
   * Read one item of a collection
   * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
   */
  getCollectionItem = async ({
    organizationId,
    projectId,
    collectionKey,
    itemId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
    const params = this.cleanParams({ appId });
    return this.request(endpoint, {
      method: "GET",
      params
    });
  };
  /**
   * Remove an item from a collection
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
   */
  deleteCollectionItem = async ({
    organizationId,
    projectId,
    collectionKey,
    itemId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
    const params = this.cleanParams({ appId });
    return this.request(endpoint, { method: "DELETE", params });
  };
  /**
   * Change an item of a collection
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items/{itemId}
   */
  updateCollectionItem = async ({
    organizationId,
    projectId,
    collectionKey,
    itemId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items/${encodeURIComponent(String(itemId))}`;
    return this.request(endpoint, {
      method: "PATCH",
      data
    });
  };
  /**
   * List a collection's readers
   * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/readers
   */
  listCollectionReaders = async ({
    organizationId,
    projectId,
    collectionKey,
    page,
    pageSize,
    lite,
    handle
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/readers`;
    const params = this.cleanParams({ page, pageSize, lite, handle });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List a collection's items
   * @method GET /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
   */
  listCollectionItems = async ({
    organizationId,
    projectId,
    collectionKey,
    page,
    pageSize,
    lite,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items`;
    const params = this.cleanParams({ page, pageSize, lite, appId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Add an item to a collection
   * @method POST /organizations/{organizationId}/projects/{projectId}/collections/{collectionKey}/items
   */
  createCollectionItem = async ({
    organizationId,
    projectId,
    collectionKey,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections/${encodeURIComponent(String(collectionKey))}/items`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Read the collection register
   * @method GET /organizations/{organizationId}/projects/{projectId}/collections
   */
  getCollectionRegister = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/collections`;
    return this.request(endpoint, { method: "GET" });
  };
};
var ContentVersionsResource = class extends BaseResource {
  /**
   * Restore a content version
   * @method POST /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}/restore
   */
  restoreContentVersion = async ({
    organizationId,
    projectId,
    versionId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content-versions/${encodeURIComponent(String(versionId))}/restore`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Get a content version
   * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions/{versionId}
   */
  getContentVersion = async ({
    organizationId,
    projectId,
    versionId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content-versions/${encodeURIComponent(String(versionId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List a document's version history
   * @method GET /organizations/{organizationId}/projects/{projectId}/content-versions
   */
  listContentVersions = async ({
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
    contentId
  }) => {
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
      contentId
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var DevelopersResource = class extends BaseResource {
  /**
   * Get one category's own fields
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
   */
  getDevelopersDocCategory = async ({
    organizationId,
    projectId,
    appId,
    categoryId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete developer doc category
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
   */
  deleteDevelopersDocCategory = async ({
    organizationId,
    projectId,
    appId,
    categoryId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Edit a developer docs category's text
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories/{categoryId}
   */
  updateDevelopersDocCategoryMeta = async ({
    organizationId,
    projectId,
    appId,
    categoryId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, {
      method: "PATCH",
      data
    });
  };
  /**
   * List developer docs categories
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
   */
  listDevelopersDocCategories = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    slug,
    icon
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      slug,
      icon
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a developer docs category
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/categories
   */
  createDevelopersDocCategory = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/categories`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get one doc with its markup, copy, page fields and shell
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
   */
  getDevelopersDoc = async ({
    organizationId,
    projectId,
    appId,
    docId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete developer doc
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
   */
  deleteDevelopersDoc = async ({
    organizationId,
    projectId,
    appId,
    docId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a developer doc's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs/{docId}
   */
  updateDevelopersDocMeta = async ({
    organizationId,
    projectId,
    appId,
    docId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs/${encodeURIComponent(String(docId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List docs in a developer portal, newest first
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
   */
  listDevelopersDocs = async ({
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
    categoryId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      status,
      isListed,
      categoryId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a doc, empty or holding its markup; slug must be unique, status defaults to draft
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/docs
   */
  createDevelopersDoc = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/docs`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Update the developer portal landing page's title, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/landing
   */
  updateDevelopersLandingMeta = async ({
    organizationId,
    projectId,
    appId,
    data,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/landing`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "PATCH", data, params });
  };
  /**
   * Get the SDK and OpenAPI sync status and recent runs; diagnostic only, starts nothing
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/developers/{appId}/sync-logs
   */
  getDevelopersSyncLogs = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/developers/${encodeURIComponent(String(appId))}/sync-logs`;
    return this.request(endpoint, { method: "GET" });
  };
};
var DraftsResource = class extends BaseResource {
  /**
   * Unarchive a draft
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/unarchive
   */
  unarchiveDraft = async ({
    organizationId,
    projectId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}/unarchive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Archive a draft
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}/archive
   */
  archiveDraft = async ({
    organizationId,
    projectId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}/archive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Draft AI edits to existing content
   * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/edit
   */
  generateEditDraft = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/generate/edit`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a draft and its build status
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
   */
  getDraft = async ({
    organizationId,
    projectId,
    draftId,
    lite
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}`;
    const params = this.cleanParams({ lite });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Delete a draft
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/mind/drafts/{draftId}
   */
  deleteDraft = async ({
    organizationId,
    projectId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/drafts/${encodeURIComponent(String(draftId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Draft new content from a prompt
   * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/generate/new
   */
  generateNewDraft = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/generate/new`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Create a copy-on-write draft of existing content for manual editing, no AI
   * @method POST /organizations/{organizationId}/projects/{projectId}/drafts/edit
   */
  createEditDraft = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/drafts/edit`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * List a project's drafts
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/drafts
   */
  listDrafts = async ({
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
    includeArchived
  }) => {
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
      includeArchived
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var EmailResource = class extends BaseResource {
  /**
   * Send transactional email
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/actions/send
   */
  sendTransactionalEmail = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/actions/send`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a contact's email timeline
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/contacts/{contactId}/timeline
   */
  getContactEmailTimeline = async ({
    organizationId,
    projectId,
    appId,
    contactId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/contacts/${encodeURIComponent(String(contactId))}/timeline`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get one email with its markup, copy, subject and status
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
   */
  getEmail = async ({
    organizationId,
    projectId,
    appId,
    emailId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete email
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
   */
  deleteEmail = async ({
    organizationId,
    projectId,
    appId,
    emailId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update an email's name, slug, subject, preheader, send-trigger sentence, header and footer, not its markup or status
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails/{emailId}
   */
  updateEmailMeta = async ({
    organizationId,
    projectId,
    appId,
    emailId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/emails/${encodeURIComponent(String(emailId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List emails in an email app, A to Z by name unless sorted
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/emails
   */
  listEmails = async ({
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
    footerId
  }) => {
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
      footerId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get one email footer with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
   */
  getEmailFooter = async ({
    organizationId,
    projectId,
    appId,
    footerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete email footer
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers/{footerId}
   */
  deleteEmailFooter = async ({
    organizationId,
    projectId,
    appId,
    footerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List footers in an email app, A to Z by name unless sorted
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
   */
  listEmailFooters = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    name
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a reusable email footer, empty or holding its markup
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/footers
   */
  createEmailFooter = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/footers`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get one email header with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
   */
  getEmailHeader = async ({
    organizationId,
    projectId,
    appId,
    headerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete email header
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers/{headerId}
   */
  deleteEmailHeader = async ({
    organizationId,
    projectId,
    appId,
    headerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List headers in an email app, A to Z by name unless sorted
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
   */
  listEmailHeaders = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a reusable email header, empty or holding its markup
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/headers
   */
  createEmailHeader = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/headers`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get an email send
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
   */
  getEmailSend = async ({
    organizationId,
    projectId,
    appId,
    sendId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends/${encodeURIComponent(String(sendId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update a send to reschedule or cancel; only planned and queued rows accept edits
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends/{sendId}
   */
  updateEmailSend = async ({
    organizationId,
    projectId,
    appId,
    sendId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends/${encodeURIComponent(String(sendId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List email sends
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
   */
  listEmailSends = async ({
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
    recipientEmail
  }) => {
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
      recipientEmail
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create an email send
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/email/{appId}/sends
   */
  createEmailSend = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/email/${encodeURIComponent(String(appId))}/sends`;
    return this.request(endpoint, { method: "POST", data });
  };
};
var FeatureRequestsResource = class extends BaseResource {
  /**
   * List everyone's feature requests ranked by votes, showing whether you voted
   * @method GET /me/feature-requests/popular
   */
  listPopularFeatureRequests = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    status,
    priority,
    voteCount,
    createdAt
  }) => {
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
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List feature requests you filed, with status, vote count and GitHub issue link
   * @method GET /me/feature-requests
   */
  listMyFeatureRequests = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    status,
    priority,
    source,
    voteCount,
    createdAt
  }) => {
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
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List comments for a feature request
   * @method GET /me/feature-requests/{featureRequestId}/comments
   */
  listFeatureRequestComments = async ({
    featureRequestId,
    page,
    pageSize,
    lite,
    sort,
    search,
    author,
    source,
    createdAt
  }) => {
    const endpoint = `/me/feature-requests/${encodeURIComponent(String(featureRequestId))}/comments`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      author,
      source,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var FormsResource = class extends BaseResource {
  /**
   * Count a form's blocked submissions
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/blocked-submissions
   */
  getFormBlockedSubmissions = async ({
    organizationId,
    projectId,
    appId,
    formId,
    windowDays
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/blocked-submissions`;
    const params = this.cleanParams({ windowDays });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get one form's markup, copy and settings
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
   */
  getForm = async ({
    organizationId,
    projectId,
    appId,
    formId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete form
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
   */
  deleteForm = async ({
    organizationId,
    projectId,
    appId,
    formId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a form's name, description and settings; not its markup, slug or active state
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}
   */
  updateFormMeta = async ({
    organizationId,
    projectId,
    appId,
    formId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * Get a form submission
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions/{submissionId}
   */
  getFormSubmission = async ({
    organizationId,
    projectId,
    appId,
    formId,
    submissionId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/submissions/${encodeURIComponent(String(submissionId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List a form's submissions
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms/{formId}/submissions
   */
  listFormSubmissions = async ({
    organizationId,
    projectId,
    appId,
    formId,
    page,
    pageSize,
    lite,
    sort,
    search,
    createdAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/forms/${encodeURIComponent(String(appId))}/forms/${encodeURIComponent(String(formId))}/submissions`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List forms in a Forms app with their submission counts, A to Z by name unless sorted
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/forms/{appId}/forms
   */
  listForms = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var HealthResource = class extends BaseResource {
  /**
   * Get a unique LLM-generated message, proving the AI pipeline is live
   * @method GET /health/echo
   */
  getHealthEcho = async () => {
    const endpoint = `/health/echo`;
    return this.request(endpoint, { method: "GET" });
  };
};
var IdeasResource = class extends BaseResource {
  /**
   * Unarchive an idea
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/unarchive
   */
  unarchiveIdea = async ({
    organizationId,
    projectId,
    ideaId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/unarchive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Approve an idea
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/approve
   */
  approveIdea = async ({
    organizationId,
    projectId,
    ideaId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/approve`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Archive an idea
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/archive
   */
  archiveIdea = async ({
    organizationId,
    projectId,
    ideaId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/archive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Dismiss an idea
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}/dismiss
   */
  dismissIdea = async ({
    organizationId,
    projectId,
    ideaId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}/dismiss`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get an idea's rationale and outline
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas/{ideaId}
   */
  getIdea = async ({
    organizationId,
    projectId,
    ideaId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas/${encodeURIComponent(String(ideaId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Where Mind stands on a project
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/status
   */
  getMindStatus = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/status`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List Mind ideas for a project
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/ideas
   */
  listIdeas = async ({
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
    includeArchived
  }) => {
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
      includeArchived
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Start this project's idea generation now
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/ideas
   */
  startIdeaGeneration = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/ideas`;
    return this.request(endpoint, { method: "POST" });
  };
};
var InvitationsResource = class extends BaseResource {
  /**
   * Resend an invitation
   * @method POST /organizations/{organizationId}/invitations/{invitationId}/resend
   */
  resendOrganizationInvitation = async ({
    organizationId,
    invitationId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}/resend`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Get an invitation by ID
   * @method GET /organizations/{organizationId}/invitations/{invitationId}
   */
  getOrganizationInvitation = async ({
    organizationId,
    invitationId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations/${encodeURIComponent(String(invitationId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List organization invitations
   * @method GET /organizations/{organizationId}/invitations
   */
  listOrganizationInvitations = async ({
    organizationId,
    page,
    pageSize,
    lite,
    sort,
    search,
    role,
    email
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/invitations`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      role,
      email
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var KBResource = class extends BaseResource {
  /**
   * Get one article with its markup, copy, page fields and shell
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
   */
  getKbArticle = async ({
    organizationId,
    projectId,
    appId,
    articleId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete KB article
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
   */
  deleteKbArticle = async ({
    organizationId,
    projectId,
    appId,
    articleId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a knowledge base article's title, slug, SEO, excerpt, tags, images, shell, categories and menu position
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles/{articleId}
   */
  updateKbArticleMeta = async ({
    organizationId,
    projectId,
    appId,
    articleId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles/${encodeURIComponent(String(articleId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List articles in one KB app, newest first
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
   */
  listKbArticles = async ({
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
    publishedAt
  }) => {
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
      publishedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create an article, empty or holding its markup; publishing also adds it to AI chat
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/articles
   */
  createKbArticle = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/articles`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a knowledge base category
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
   */
  getKbCategory = async ({
    organizationId,
    projectId,
    appId,
    categoryId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete KB category
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
   */
  deleteKbCategory = async ({
    organizationId,
    projectId,
    appId,
    categoryId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a category's handle, public title and description; cannot re-slug, reorder or re-parent it
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories/{categoryId}
   */
  updateKbCategoryMeta = async ({
    organizationId,
    projectId,
    appId,
    categoryId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories/${encodeURIComponent(String(categoryId))}`;
    return this.request(endpoint, {
      method: "PATCH",
      data
    });
  };
  /**
   * List knowledge base categories
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
   */
  listKbCategories = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    slug,
    icon
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      slug,
      icon
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a category, optionally nested under a parent; order assigned automatically
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/categories
   */
  createKbCategory = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/categories`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Update the knowledge base landing page's title, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/kb/{appId}/landing
   */
  updateKbLandingMeta = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/kb/${encodeURIComponent(String(appId))}/landing`;
    return this.request(endpoint, { method: "PATCH", data });
  };
};
var MeResource = class extends BaseResource {
  /**
   * List your suspension appeal thread, both your messages and admin replies
   * @method GET /me/suspension-messages
   */
  listMySuspensionMessages = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    authorType,
    authorId,
    createdAt
  }) => {
    const endpoint = `/me/suspension-messages`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      authorType,
      authorId,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List the caller's notifications, filterable by read status and type
   * @method GET /me/notifications
   */
  listMyNotifications = async ({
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
    subject
  }) => {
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
      subject
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List my organizations
   * @method GET /me/organizations
   */
  listMyOrganizations = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    name,
    slug,
    createdAt,
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List my pending invitations
   * @method GET /me/invitations
   */
  listMyInvitations = async ({
    page,
    pageSize,
    lite,
    sort,
    role
  }) => {
    const endpoint = `/me/invitations`;
    const params = this.cleanParams({ page, pageSize, lite, sort, role });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List my activity
   * @method GET /me/activities
   */
  listMyActivities = async ({
    page,
    pageSize,
    lite,
    sort,
    search,
    action,
    resourceType
  }) => {
    const endpoint = `/me/activities`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      action,
      resourceType
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get my profile and memberships
   * @method GET /me
   */
  getMe = async () => {
    const endpoint = `/me`;
    return this.request(endpoint, { method: "GET" });
  };
};
var OrganizationMembersResource = class extends BaseResource {
  /**
   * List a member's project access
   * @method GET /organizations/{organizationId}/members/{memberId}/project-memberships
   */
  listMemberProjectMemberships = async ({
    organizationId,
    memberId,
    page,
    pageSize,
    lite,
    sort,
    role,
    joinedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/project-memberships`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      role,
      joinedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List a member's app access
   * @method GET /organizations/{organizationId}/members/{memberId}/app-memberships
   */
  listMemberAppMemberships = async ({
    organizationId,
    memberId,
    page,
    pageSize,
    lite,
    sort,
    appType,
    role,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/app-memberships`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      appType,
      role,
      projectId
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get member activities
   * @method GET /organizations/{organizationId}/members/{memberId}/activities
   */
  listOrganizationMemberActivities = async ({
    organizationId,
    memberId,
    page,
    pageSize,
    lite,
    sort,
    search,
    action,
    resourceType
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}/activities`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      action,
      resourceType
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get an organization member
   * @method GET /organizations/{organizationId}/members/{memberId}
   */
  getOrganizationMember = async ({
    organizationId,
    memberId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/members/${encodeURIComponent(String(memberId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List organization members
   * @method GET /organizations/{organizationId}/members
   */
  listOrganizationMembers = async ({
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
    invitedAt
  }) => {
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
      invitedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var OrganizationsResource = class extends BaseResource {
  /**
   * Get a service account
   * @method GET /organizations/{organizationId}/service-accounts/{accountId}
   */
  getServiceAccount = async ({
    organizationId,
    accountId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/service-accounts/${encodeURIComponent(String(accountId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List an organization's service accounts, newest first
   * @method GET /organizations/{organizationId}/service-accounts
   */
  listServiceAccounts = async ({
    organizationId,
    page,
    pageSize,
    lite,
    sort,
    search,
    name,
    email,
    createdAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/service-accounts`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      email,
      createdAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get an organization
   * @method GET /organizations/{organizationId}
   */
  getOrganization = async ({
    organizationId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get an organization by slug
   * @method GET /organizations/by-slug/{slug}
   */
  getOrganizationBySlug = async ({
    slug
  }) => {
    const endpoint = `/organizations/by-slug/${encodeURIComponent(String(slug))}`;
    return this.request(endpoint, { method: "GET" });
  };
};
var PeopleResource = class extends BaseResource {
  /**
   * Approve a segment
   * @method POST /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/approve
   */
  approveSegment = async ({
    organizationId,
    projectId,
    segmentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}/approve`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Preview a segment's members
   * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}/preview
   */
  getSegmentPreview = async ({
    organizationId,
    projectId,
    segmentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}/preview`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Erase a person — sever, scrub, retain
   * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/erasures
   */
  erasePerson = async ({
    organizationId,
    projectId,
    personId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/erasures`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Set a custom field on a person
   * @method PUT /organizations/{organizationId}/projects/{projectId}/people/{personId}/fields
   */
  setPersonField = async ({
    organizationId,
    projectId,
    personId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/fields`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * List a person's timeline
   * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}/edges
   */
  listPersonTimeline = async ({
    organizationId,
    projectId,
    personId,
    page,
    pageSize,
    lite
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/edges`;
    const params = this.cleanParams({ page, pageSize, lite });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Tag a person
   * @method POST /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
   */
  tagPerson = async ({
    organizationId,
    projectId,
    personId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/tags`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Remove a tag from a person
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/people/{personId}/tags
   */
  untagPerson = async ({
    organizationId,
    projectId,
    personId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}/tags`;
    return this.request(endpoint, { method: "DELETE", data });
  };
  /**
   * List people's property keys
   * @method GET /organizations/{organizationId}/projects/{projectId}/people/property-keys
   */
  getPersonPropertyKeys = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/property-keys`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Merge two person property keys
   * @method POST /organizations/{organizationId}/projects/{projectId}/people/property-keys
   */
  mergePersonPropertyKeys = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/property-keys`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a segment
   * @method GET /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
   */
  getSegment = async ({
    organizationId,
    projectId,
    segmentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update a segment
   * @method PUT /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
   */
  updateSegment = async ({
    organizationId,
    projectId,
    segmentId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * Delete a segment definition
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/segments/{segmentId}
   */
  deleteSegment = async ({
    organizationId,
    projectId,
    segmentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments/${encodeURIComponent(String(segmentId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Get a person
   * @method GET /organizations/{organizationId}/projects/{projectId}/people/{personId}
   */
  getPerson = async ({
    organizationId,
    projectId,
    personId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update person
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/people/{personId}
   */
  updatePerson = async ({
    organizationId,
    projectId,
    personId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/${encodeURIComponent(String(personId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * Resolve a person by email address
   * @method GET /organizations/{organizationId}/projects/{projectId}/people/by-email
   */
  getPersonByEmail = async ({
    organizationId,
    projectId,
    email
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/by-email`;
    const params = this.cleanParams({ email });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Attach an email address to an anonymous visitor
   * @method POST /organizations/{organizationId}/projects/{projectId}/people/identify
   */
  identify = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people/identify`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * The deletion ledger, newest first
   * @method GET /organizations/{organizationId}/projects/{projectId}/erasures
   */
  listErasures = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/erasures`;
    const params = this.cleanParams({ page, pageSize, lite });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List segments
   * @method GET /organizations/{organizationId}/projects/{projectId}/segments
   */
  listSegments = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments`;
    const params = this.cleanParams({ page, pageSize, lite });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a segment
   * @method POST /organizations/{organizationId}/projects/{projectId}/segments
   */
  createSegment = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/segments`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * List people
   * @method GET /organizations/{organizationId}/projects/{projectId}/people
   */
  listPeople = async ({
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
    locale
  }) => {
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
      locale
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create person
   * @method POST /organizations/{organizationId}/projects/{projectId}/people
   */
  createPerson = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/people`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Record something a visitor did
   * @method POST /organizations/{organizationId}/projects/{projectId}/edges
   */
  track = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/edges`;
    return this.request(endpoint, { method: "POST", data });
  };
};
var PlansResource = class extends BaseResource {
  /**
   * Unarchive a plan
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/unarchive
   */
  unarchivePlan = async ({
    organizationId,
    projectId,
    planId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/unarchive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Approve a plan
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/approve
   */
  approvePlan = async ({
    organizationId,
    projectId,
    planId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/approve`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Archive a plan
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/archive
   */
  archivePlan = async ({
    organizationId,
    projectId,
    planId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/archive`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Reject a plan
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}/reject
   */
  rejectPlan = async ({
    organizationId,
    projectId,
    planId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}/reject`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a plan and its paper trail
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans/{planId}
   */
  getPlan = async ({
    organizationId,
    projectId,
    planId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/plans/${encodeURIComponent(String(planId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List Mind plans for a project
   * @method GET /organizations/{organizationId}/projects/{projectId}/mind/plans
   */
  listPlans = async ({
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
    includeArchived
  }) => {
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
      includeArchived
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectAppsResource = class extends BaseResource {
  /**
   * Get a project app by slug
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/by-slug/{appSlug}
   */
  getProjectAppBySlug = async ({
    organizationId,
    projectId,
    appSlug
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/by-slug/${encodeURIComponent(String(appSlug))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get an app's settings
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
   */
  getAppSettings = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/settings`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update an app's settings
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/{appId}/settings
   */
  updateAppSettings = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}/settings`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * Get a project app by ID
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/{appId}
   */
  getProjectApp = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/${encodeURIComponent(String(appId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List soft-deleted apps in a project's trash, restorable or permanently deletable
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/trash
   */
  listDeletedProjectApps = async ({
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
    isActive
  }) => {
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
      isActive
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List a project's apps
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps
   */
  listProjectApps = async ({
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
    isActive
  }) => {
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
      isActive
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectBrandingResource = class extends BaseResource {
  /**
   * Get a branding profile
   * @method GET /organizations/{organizationId}/projects/{projectId}/brandings/{brandingId}
   */
  getProjectBranding = async ({
    organizationId,
    projectId,
    brandingId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/brandings/${encodeURIComponent(String(brandingId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List branding profiles
   * @method GET /organizations/{organizationId}/projects/{projectId}/brandings
   */
  listProjectBrandings = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectDomainsResource = class extends BaseResource {
  /**
   * Get a domain's DNS records, checked
   * @method GET /organizations/{organizationId}/projects/{projectId}/domains/{domainId}/verification
   */
  getDomainVerificationInstructions = async ({
    organizationId,
    projectId,
    domainId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/domains/${encodeURIComponent(String(domainId))}/verification`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List project domains
   * @method GET /organizations/{organizationId}/projects/{projectId}/domains
   */
  listProjectDomains = async ({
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
    verificationStatus
  }) => {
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
      verificationStatus
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectFilesResource = class extends BaseResource {
  /**
   * Restore an item from the file trash
   * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}/restore
   */
  restoreFileTrashItem = async ({
    organizationId,
    projectId,
    itemId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/${encodeURIComponent(String(itemId))}/restore`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * List places where a file is referenced
   * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/references
   */
  listFileReferences = async ({
    organizationId,
    projectId,
    fileId,
    page,
    pageSize,
    lite,
    sort,
    search,
    type,
    id
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/references`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      type,
      id
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Replace a file's content
   * @method PUT /organizations/{organizationId}/projects/{projectId}/files/{fileId}/content
   */
  replaceFileContent = async ({
    organizationId,
    projectId,
    fileId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/content`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * Save files from urls
   * @method POST /organizations/{organizationId}/projects/{projectId}/files/save-from-urls
   */
  saveFilesFromUrls = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/save-from-urls`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Permanently delete a file trash item
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/trash/{itemId}
   */
  permanentDeleteFileTrashItem = async ({
    organizationId,
    projectId,
    itemId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/${encodeURIComponent(String(itemId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Read a file's content inline
   * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}/open
   */
  openFile = async ({
    organizationId,
    projectId,
    fileId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}/open`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Empty the file trash
   * @method POST /organizations/{organizationId}/projects/{projectId}/files/trash/empty
   */
  emptyFileTrash = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash/empty`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a file's metadata
   * @method GET /organizations/{organizationId}/projects/{projectId}/files/{fileId}
   */
  getFile = async ({
    organizationId,
    projectId,
    fileId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete a file
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/files/{fileId}
   */
  deleteFile = async ({
    organizationId,
    projectId,
    fileId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a file's metadata
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/files/{fileId}
   */
  updateFile = async ({
    organizationId,
    projectId,
    fileId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/${encodeURIComponent(String(fileId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * Search files by meaning
   * @method GET /organizations/{organizationId}/projects/{projectId}/files/search
   */
  searchFiles = async ({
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
    limit
  }) => {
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
      limit
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List the file trash
   * @method GET /organizations/{organizationId}/projects/{projectId}/files/trash
   */
  listFileTrash = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    search,
    mimeType,
    deletedBy,
    deletedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/trash`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      mimeType,
      deletedBy,
      deletedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Save a file from text or image content
   * @method POST /organizations/{organizationId}/projects/{projectId}/files/save
   */
  saveFile = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files/save`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * List a project's files
   * @method GET /organizations/{organizationId}/projects/{projectId}/files
   */
  listFiles = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    search,
    isPublic,
    mimeType
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/files`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      isPublic,
      mimeType
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectFoundationResource = class extends BaseResource {
  /**
   * Remove a document from a foundation tenet
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/foundation/{item}/{fileId}
   */
  unlinkProjectFoundation = async ({
    organizationId,
    projectId,
    item,
    fileId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation/${encodeURIComponent(String(item))}/${encodeURIComponent(String(fileId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List a document under a foundation tenet
   * @method PUT /organizations/{organizationId}/projects/{projectId}/foundation/{item}
   */
  linkProjectFoundation = async ({
    organizationId,
    projectId,
    item,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation/${encodeURIComponent(String(item))}`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * Read a project's foundation
   * @method GET /organizations/{organizationId}/projects/{projectId}/foundation
   */
  getProjectFoundation = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/foundation`;
    return this.request(endpoint, { method: "GET" });
  };
};
var ProjectLegalDocumentsResource = class extends BaseResource {
  /**
   * Publish a draft project legal document
   * @method POST /organizations/{organizationId}/projects/{projectId}/legal/{documentId}/publish
   */
  publishProjectLegalDocument = async ({
    organizationId,
    projectId,
    documentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}/publish`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Get a project legal document by ID
   * @method GET /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
   */
  getProjectLegalDocument = async ({
    organizationId,
    projectId,
    documentId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update a draft project legal document
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/legal/{documentId}
   */
  updateProjectLegalDocument = async ({
    organizationId,
    projectId,
    documentId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal/${encodeURIComponent(String(documentId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List project legal documents
   * @method GET /organizations/{organizationId}/projects/{projectId}/legal
   */
  listProjectLegalDocuments = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    type,
    status
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      type,
      status
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a new draft project legal document
   * @method POST /organizations/{organizationId}/projects/{projectId}/legal
   */
  createProjectLegalDocument = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/legal`;
    return this.request(endpoint, { method: "POST", data });
  };
};
var ProjectMembersResource = class extends BaseResource {
  /**
   * Get a project member by ID
   * @method GET /organizations/{organizationId}/projects/{projectId}/members/{memberId}
   */
  getProjectMember = async ({
    organizationId,
    projectId,
    memberId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/members/${encodeURIComponent(String(memberId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List project members
   * @method GET /organizations/{organizationId}/projects/{projectId}/members
   */
  listProjectMembers = async ({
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
    joinedAt
  }) => {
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
      joinedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectRedirectsResource = class extends BaseResource {
  /**
   * Get a project redirect
   * @method GET /organizations/{organizationId}/projects/{projectId}/redirects/{redirectId}
   */
  getProjectRedirect = async ({
    organizationId,
    projectId,
    redirectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/redirects/${encodeURIComponent(String(redirectId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List project redirects
   * @method GET /organizations/{organizationId}/projects/{projectId}/redirects
   */
  listProjectRedirects = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectTrashResource = class extends BaseResource {
  /**
   * Restore a trash batch
   * @method POST /organizations/{organizationId}/projects/{projectId}/trash/batches/{batchId}/restore
   */
  restoreProjectTrashBatch = async ({
    organizationId,
    projectId,
    batchId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/batches/${encodeURIComponent(String(batchId))}/restore`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Restore a project trash item
   * @method POST /organizations/{organizationId}/projects/{projectId}/trash/{trashId}/restore
   */
  restoreProjectTrashItem = async ({
    organizationId,
    projectId,
    trashId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}/restore`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Get a project trash item
   * @method GET /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
   */
  getProjectTrashItem = async ({
    organizationId,
    projectId,
    trashId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Permanently delete a project trash item
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash/{trashId}
   */
  permanentDeleteProjectTrashItem = async ({
    organizationId,
    projectId,
    trashId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash/${encodeURIComponent(String(trashId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List the project trash
   * @method GET /organizations/{organizationId}/projects/{projectId}/trash
   */
  listProjectTrash = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    search,
    entityType
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      entityType
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Empty the project trash
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/trash
   */
  emptyProjectTrash = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/trash`;
    return this.request(endpoint, { method: "DELETE" });
  };
};
var ProjectVarsResource = class extends BaseResource {
  /**
   * Read a variable
   * @method GET /organizations/{organizationId}/projects/{projectId}/vars/{varId}
   */
  getProjectVar = async ({
    organizationId,
    projectId,
    varId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Change a variable
   * @method PUT /organizations/{organizationId}/projects/{projectId}/vars/{varId}
   */
  updateProjectVar = async ({
    organizationId,
    projectId,
    varId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * Remove a variable
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/vars/{varId}
   */
  deleteProjectVar = async ({
    organizationId,
    projectId,
    varId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars/${encodeURIComponent(String(varId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List a project's variables
   * @method GET /organizations/{organizationId}/projects/{projectId}/vars
   */
  listProjectVars = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    search,
    name
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Define a variable
   * @method POST /organizations/{organizationId}/projects/{projectId}/vars
   */
  createProjectVar = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/vars`;
    return this.request(endpoint, { method: "POST", data });
  };
};
var ProjectWellKnownFilesResource = class extends BaseResource {
  /**
   * Get a project well-known file
   * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files/{wellKnownFileId}
   */
  getProjectWellKnownFile = async ({
    organizationId,
    projectId,
    wellKnownFileId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/well-known-files/${encodeURIComponent(String(wellKnownFileId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List project well-known files
   * @method GET /organizations/{organizationId}/projects/{projectId}/well-known-files
   */
  listProjectWellKnownFiles = async ({
    organizationId,
    projectId,
    page,
    pageSize,
    lite,
    sort,
    search,
    createdAt,
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/well-known-files`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var ProjectWorkflowsResource = class extends BaseResource {
  /**
   * Get a workflow run
   * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
   */
  getWorkflowRun = async ({
    organizationId,
    projectId,
    runId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs/${encodeURIComponent(String(runId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Dismiss a workflow run
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs/{runId}
   */
  dismissWorkflowRun = async ({
    organizationId,
    projectId,
    runId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs/${encodeURIComponent(String(runId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List workflow runs
   * @method GET /organizations/{organizationId}/projects/{projectId}/workflows/runs
   */
  listWorkflowRuns = async ({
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
    includeDismissed
  }) => {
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
      includeDismissed
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Start a workflow run
   * @method POST /organizations/{organizationId}/projects/{projectId}/workflows/runs
   */
  createWorkflowRun = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Dismiss every finished workflow run
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/workflows/runs
   */
  dismissFinishedWorkflowRuns = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/workflows/runs`;
    return this.request(endpoint, { method: "DELETE" });
  };
};
var ProjectsResource = class extends BaseResource {
  /**
   * Apply Mind cleanup to finished work
   * @method POST /organizations/{organizationId}/projects/{projectId}/mind/cleanup
   */
  cleanUpMind = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/mind/cleanup`;
    return this.request(endpoint, { method: "POST" });
  };
  /**
   * Get a project by slug
   * @method GET /organizations/{organizationId}/projects/by-slug/{projectSlug}
   */
  getProjectBySlug = async ({
    organizationId,
    projectSlug
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/by-slug/${encodeURIComponent(String(projectSlug))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Search project knowledge
   * @method GET /organizations/{organizationId}/projects/{projectId}/search
   */
  searchSources = async ({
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
    sourceTypes
  }) => {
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
      sourceTypes
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * List published content paths
   * @method GET /organizations/{organizationId}/projects/{projectId}/urls
   */
  listProjectUrls = async ({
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
    path
  }) => {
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
      path
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get a project
   * @method GET /organizations/{organizationId}/projects/{projectId}
   */
  getProject = async ({
    organizationId,
    projectId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List projects
   * @method GET /organizations/{organizationId}/projects
   */
  listProjects = async ({
    organizationId,
    page,
    pageSize,
    lite,
    sort,
    search,
    name,
    slug,
    createdAt,
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var SocialsResource = class extends BaseResource {
  /**
   * Publish a social post
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/{postId}/publish
   */
  publishSocialPost = async ({
    organizationId,
    projectId,
    appId,
    postId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}/publish`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Draft a social post from a brief
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/posts/draft
   */
  draftSocialPost = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/posts/draft`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Replace a publish target's credential
   * @method PUT /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}/credentials
   */
  replaceSocialPublishTargetCredentials = async ({
    organizationId,
    projectId,
    appId,
    targetId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}/credentials`;
    return this.request(endpoint, { method: "PUT", data });
  };
  /**
   * Get a publish target
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
   */
  getSocialPublishTarget = async ({
    organizationId,
    projectId,
    appId,
    targetId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Update a publish target
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets/{targetId}
   */
  updateSocialPublishTarget = async ({
    organizationId,
    projectId,
    appId,
    targetId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets/${encodeURIComponent(String(targetId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List publish targets
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/socials/{appId}/publish-targets
   */
  listSocialPublishTargets = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    platform,
    enabled
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/socials/${encodeURIComponent(String(appId))}/publish-targets`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      platform,
      enabled
    });
    return this.request(endpoint, { method: "GET", params });
  };
};
var WebsiteResource = class extends BaseResource {
  /**
   * Ask search engines to recrawl content
   * @method POST /organizations/{organizationId}/projects/{projectId}/content/search-index
   */
  submitContentToSearchEngines = async ({
    organizationId,
    projectId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/content/search-index`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get the one seeded blog archive page
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
   */
  getWebsiteBlogPage = async ({
    organizationId,
    projectId,
    appId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/blog-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Update the website blog archive page's title, slug, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/blog-page
   */
  updateWebsiteBlogPageMeta = async ({
    organizationId,
    projectId,
    appId,
    data,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/blog-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "PATCH", data, params });
  };
  /**
   * Get a site's cookie consent settings
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/consent
   */
  getWebsiteConsentSettings = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/consent`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get one dialog with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
   */
  getWebsiteDialog = async ({
    organizationId,
    projectId,
    appId,
    dialogId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs/${encodeURIComponent(String(dialogId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete dialog
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs/{dialogId}
   */
  deleteWebsiteDialog = async ({
    organizationId,
    projectId,
    appId,
    dialogId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs/${encodeURIComponent(String(dialogId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List popup dialogs (modals, banners, slide-ins) in a site, A to Z by name
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
   */
  listWebsiteDialogs = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a popup dialog, empty or holding its markup; nothing shows it until a link opens it
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/dialogs
   */
  createWebsiteDialog = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/dialogs`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get a site's custom domain
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains/{domainId}
   */
  getWebsiteCustomDomain = async ({
    organizationId,
    projectId,
    appId,
    domainId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/domains/${encodeURIComponent(String(domainId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * List a site's custom domains
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/domains
   */
  listWebsiteCustomDomains = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get one website footer with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
   */
  getWebsiteFooter = async ({
    organizationId,
    projectId,
    appId,
    footerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete website footer
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers/{footerId}
   */
  deleteWebsiteFooter = async ({
    organizationId,
    projectId,
    appId,
    footerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers/${encodeURIComponent(String(footerId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List a site's footers A to Z by name, each with its markup unless lite
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
   */
  listWebsiteFooters = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a reusable website footer, empty or holding its markup
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/footers
   */
  createWebsiteFooter = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/footers`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get one website header with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
   */
  getWebsiteHeader = async ({
    organizationId,
    projectId,
    appId,
    headerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete website header
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers/{headerId}
   */
  deleteWebsiteHeader = async ({
    organizationId,
    projectId,
    appId,
    headerId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers/${encodeURIComponent(String(headerId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List a site's headers A to Z by name, each with its markup unless lite
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
   */
  listWebsiteHeaders = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a reusable website header, empty or holding its markup
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/headers
   */
  createWebsiteHeader = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/headers`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get the one seeded page at the site root
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
   */
  getWebsiteLanding = async ({
    organizationId,
    projectId,
    appId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/landing`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Update the website landing page's title, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/landing
   */
  updateWebsiteLandingMeta = async ({
    organizationId,
    projectId,
    appId,
    data,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/landing`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "PATCH", data, params });
  };
  /**
   * Get one layout with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
   */
  getWebsiteLayout = async ({
    organizationId,
    projectId,
    appId,
    layoutId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts/${encodeURIComponent(String(layoutId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete website layout
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts/{layoutId}
   */
  deleteWebsiteLayout = async ({
    organizationId,
    projectId,
    appId,
    layoutId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts/${encodeURIComponent(String(layoutId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List page layouts available when creating a page, A to Z by name
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
   */
  listWebsiteLayouts = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a layout, empty or holding its markup; pages set layoutId to wear it
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/layouts
   */
  createWebsiteLayout = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/layouts`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get the one seeded not found page
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
   */
  getWebsiteNotFoundPage = async ({
    organizationId,
    projectId,
    appId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/not-found-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Update the website not-found page's title, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/not-found-page
   */
  updateWebsiteNotFoundPageMeta = async ({
    organizationId,
    projectId,
    appId,
    data,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/not-found-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "PATCH", data, params });
  };
  /**
   * Get one page with its markup, copy, page fields and shell
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
   */
  getWebsitePage = async ({
    organizationId,
    projectId,
    appId,
    pageId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete website page
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
   */
  deleteWebsitePage = async ({
    organizationId,
    projectId,
    appId,
    pageId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a website page's title, slug, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages/{pageId}
   */
  updateWebsitePageMeta = async ({
    organizationId,
    projectId,
    appId,
    pageId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages/${encodeURIComponent(String(pageId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List a site's pages with slug, live URL and publish status, A to Z by name
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
   */
  listWebsitePages = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a page, empty or holding its markup; status defaults to published, live at once
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/pages
   */
  createWebsitePage = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/pages`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get one blog post with its markup, copy, page fields and shell
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
   */
  getWebsitePost = async ({
    organizationId,
    projectId,
    appId,
    postId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete blog post
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
   */
  deleteWebsitePost = async ({
    organizationId,
    projectId,
    appId,
    postId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * Update a blog post's title, slug, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts/{postId}
   */
  updateWebsitePostMeta = async ({
    organizationId,
    projectId,
    appId,
    postId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts/${encodeURIComponent(String(postId))}`;
    return this.request(endpoint, { method: "PATCH", data });
  };
  /**
   * List blog posts in a site, newest first, with author, tags and status
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
   */
  listWebsitePosts = async ({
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
    updatedAt
  }) => {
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
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a blog post, empty or holding its markup; status defaults to draft
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/posts
   */
  createWebsitePost = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/posts`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get one sidebar with its markup and copy
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
   */
  getWebsiteSidebar = async ({
    organizationId,
    projectId,
    appId,
    sidebarId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars/${encodeURIComponent(String(sidebarId))}`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Delete website sidebar
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars/{sidebarId}
   */
  deleteWebsiteSidebar = async ({
    organizationId,
    projectId,
    appId,
    sidebarId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars/${encodeURIComponent(String(sidebarId))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List a site's sidebars A to Z by name, each with its markup unless lite
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
   */
  listWebsiteSidebars = async ({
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
    updatedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      name,
      createdAt,
      updatedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Create a reusable sidebar, empty or holding its markup
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sidebars
   */
  createWebsiteSidebar = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sidebars`;
    return this.request(endpoint, { method: "POST", data });
  };
  /**
   * Get the one seeded sign-in page
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
   */
  getWebsiteSignInPage = async ({
    organizationId,
    projectId,
    appId,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sign-in-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Update the website sign-in page's title, SEO, excerpt, tags, images and shell
   * @method PATCH /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/sign-in-page
   */
  updateWebsiteSignInPageMeta = async ({
    organizationId,
    projectId,
    appId,
    data,
    draftId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/sign-in-page`;
    const params = this.cleanParams({ draftId });
    return this.request(endpoint, { method: "PATCH", data, params });
  };
  /**
   * List a site's tags
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tags
   */
  listWebsiteTags = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    tag
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/tags`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      tag
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Get a site's tracking settings
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/tracking
   */
  getWebsiteTrackingSettings = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/tracking`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get existing page slugs and each page's layout, to avoid duplicate slugs
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/urls
   */
  getWebsiteUrls = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/urls`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get a site's Apple sign-in state
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/apple
   */
  getWebsiteViewerApple = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth/apple`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get a site's viewer sign-in settings
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth
   */
  getWebsiteViewerAuth = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Get a site's viewer SSO providers
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewer-auth/sso
   */
  getWebsiteViewerSso = async ({
    organizationId,
    projectId,
    appId
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewer-auth/sso`;
    return this.request(endpoint, { method: "GET" });
  };
  /**
   * Remove a website viewer
   * @method DELETE /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers/{uid}
   */
  removeWebsiteViewer = async ({
    organizationId,
    projectId,
    appId,
    uid
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers/${encodeURIComponent(String(uid))}`;
    return this.request(endpoint, { method: "DELETE" });
  };
  /**
   * List website viewers
   * @method GET /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
   */
  listWebsiteViewers = async ({
    organizationId,
    projectId,
    appId,
    page,
    pageSize,
    lite,
    sort,
    search,
    signedInAt,
    invitedAt
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers`;
    const params = this.cleanParams({
      page,
      pageSize,
      lite,
      sort,
      search,
      signedInAt,
      invitedAt
    });
    return this.request(endpoint, { method: "GET", params });
  };
  /**
   * Invite a website viewer
   * @method POST /organizations/{organizationId}/projects/{projectId}/apps/website/{appId}/viewers
   */
  inviteWebsiteViewer = async ({
    organizationId,
    projectId,
    appId,
    data
  }) => {
    const endpoint = `/organizations/${encodeURIComponent(String(organizationId))}/projects/${encodeURIComponent(String(projectId))}/apps/website/${encodeURIComponent(String(appId))}/viewers`;
    return this.request(endpoint, { method: "POST", data });
  };
};
var GiantContextClient = class {
  baseUrl;
  timeout;
  apiKey;
  jwtToken = null;
  tokenExpiresAt = 0;
  constructor(config) {
    this.apiKey = config.apiKey;
    this.baseUrl = (config.baseUrl || "https://api.giantcontext.com").replace(
      /\/$/,
      ""
    );
    this.timeout = config.timeout || 3e4;
  }
  async fetchWithTimeout(url, init) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "x-source": "sdk",
          ...init?.headers
        }
      });
      if (!response.ok) {
        const body = await response.text();
        throw new GiantContextError(response.status, body);
      }
      return response;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  async getToken() {
    if (this.jwtToken && Date.now() < this.tokenExpiresAt - 6e4) {
      return this.jwtToken;
    }
    const response = await this.fetchWithTimeout(
      `${this.baseUrl}/auth/token`,
      {
        method: "POST",
        body: JSON.stringify({ apiKey: this.apiKey })
      }
    );
    const data = await response.json();
    this.jwtToken = data.token;
    this.tokenExpiresAt = new Date(data.expiresAt).getTime();
    return this.jwtToken;
  }
  async request(url, options) {
    const token = await this.getToken();
    let path = `${this.baseUrl}${url}`;
    if (options.params) {
      const searchParams = new URLSearchParams();
      for (const [key, value] of Object.entries(options.params)) {
        if (value !== void 0 && value !== null) {
          searchParams.set(key, String(value));
        }
      }
      const qs = searchParams.toString();
      if (qs) path += `?${qs}`;
    }
    const response = await this.fetchWithTimeout(path, {
      method: options.method,
      headers: { Authorization: `Bearer ${token}` },
      body: options.data ? JSON.stringify(options.data) : void 0
    });
    if (response.status === 204) return void 0;
    return response.json();
  }
};
var GiantContext = class {
  client;
  apiKeys;
  analytics;
  appMembers;
  bugReports;
  builder;
  crm;
  chat;
  collections;
  contentVersions;
  developers;
  drafts;
  email;
  featureRequests;
  forms;
  health;
  ideas;
  invitations;
  kb;
  me;
  organizationMembers;
  organizations;
  people;
  plans;
  projectApps;
  projectBranding;
  projectDomains;
  projectFiles;
  projectFoundation;
  projectLegalDocuments;
  projectMembers;
  projectRedirects;
  projectTrash;
  projectVars;
  projectWellKnownFiles;
  projectWorkflows;
  projects;
  socials;
  website;
  constructor(config) {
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
      this.client
    );
    this.projectMembers = new ProjectMembersResource(this.client);
    this.projectRedirects = new ProjectRedirectsResource(this.client);
    this.projectTrash = new ProjectTrashResource(this.client);
    this.projectVars = new ProjectVarsResource(this.client);
    this.projectWellKnownFiles = new ProjectWellKnownFilesResource(
      this.client
    );
    this.projectWorkflows = new ProjectWorkflowsResource(this.client);
    this.projects = new ProjectsResource(this.client);
    this.socials = new SocialsResource(this.client);
    this.website = new WebsiteResource(this.client);
  }
};
var createGiantContext = (config) => {
  return new GiantContext(config);
};
var index_default = createGiantContext;
export {
  GiantContext,
  GiantContextError,
  createGiantContext,
  index_default as default
};
