# Task

Support subdomains as configurable multi-tenant entities within the app. Each subdomain should render as if it were its own instance of the app.

- Create migration to add subdomain to the database. Every post has a foreign key to subdomain.
- Read subdomain when the app loads
-- Use it as a filter when loading posts
-- Load subdomain-specific CSS

For local dev, add a x-subdomain fallback header or accept a ?subdomain= query param so subdomains can be tested without DNS entries.
