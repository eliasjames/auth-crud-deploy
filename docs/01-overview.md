# Overview
`auth-crud` is a framework to handle common web app chores.

## Common chores
- Serve a home page
-- header
---- logo, far left
---- links, centered
---- login, far right
-- body
---- text: lorem ipsum
---- centered
-- footer
---- link collection: about, blog, contact, demo
---- centered
-- responsive design
- Login
-- Support major auth providers
-- If auth matches database entry, redirect to dashboard
- Dashboard
-- LH nav, collapseable, open on first load
-- Left-aligned body
-- Display a list of app tables accessible to the user
-- Clicking a table takes user to CRUD pages
- Table Browse
-- Check permissions before loading and error if needed
-- Display a list of table's records
-- Links for each CRUD action
- CRUD Pages
-- Check permissions before loading and error if needed
-- Dynamically generated based on table schema
-- Input forms for Create and Update
-- Form validation and error messaging
-- Display page for Read
- Blog

