---
description: "Route definition for the home page (/), composing the home template from the Sanity home singleton."
layout: templates/home/home.njk
permalink: /
docNo: "01"
eleventyNavigation:
  key: home
  title: Home
eleventyComputed:
  title: "{{ cms.home[0].pageTitle }}"
  hero:
    tagline: "{{ cms.home[0].tagline }}"
    videoSrc: "{{ cms.home[0].videoSrc }}"
    videoPoster: "{{ cms.home[0].videoPoster }}"
  value:
    heading: "{{ cms.home[0].valuePropHeading }}"
    body: "{{ cms.home[0].valuePropBodyHtml | safe }}"
  recognition:
    heading: "{{ cms.home[0].recognitionHeading }}"
    body: "{{ cms.home[0].recognitionBody }}"
  work:
    heading: "{{ cms.home[0].workHeading }}"
    body: "{{ cms.home[0].workBodyHtml | safe }}"
  impact:
    heading: "{{ cms.home[0].impactHeading }}"
    body: "{{ cms.home[0].impactBodyHtml | safe }}"
metaDescription: "no metaDescription defined"
metaKeywords: "user experience, eleventy, sanity, tailwind"
canonicalUrl: "https://dataink.io"
skipLinks:
  - hero
  - bio
  - awards
  - projects
enableChoreography: true
---
