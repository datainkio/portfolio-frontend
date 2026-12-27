---
description: "Route definition for the /docs/ landing page, driven by cms.documentationLanding)."
layout: "templates/docs/docs.njk"
permalink: "/docs/"
docNo: "3.14"
# `key` is an identifier, not a label: the Sanity site pages and Design name
# "Docs" as their parent, so they nest under this entry in the site map. Change
# the label with `title`.
eleventyNavigation:
  key: Docs
  title: Lessons Learned
  order: 25
eleventyComputed:
  title: "{{ cms.documentationLanding[0].pageTitle | safe }}"
  pageBody: "{{ cms.documentationLanding[0].pageBodyHtml | safe }}"
  children: ""
  metaDescription: "{{ (cms.documentationLanding[0].seo.description or 'Documentation for dataink.io: design strategy, frontend, backend and content models.') | safe }}"
  noIndex: "{{ 'true' if cms.documentationLanding[0].seo.noIndex else '' }}"
canonicalUrl: "https://dataink.io/docs/"
skipLinks:
  - main
enableChoreography: false
---
