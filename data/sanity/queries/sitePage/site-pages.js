/** @format */
import groq from "groq";
import { SITE_PAGE_PROJECTION } from "../../projections/sitePage/sitePageProjection.js";

export const sitePagesQuery = {
  id: "sitePages",
  description: "Every general-use site page, in Studio drag order: title, body, parent and SEO",
  cacheDuration: process.env.SANITY_CACHE_DURATION || "1d",
  // `orderRank` is the drag order set in the Studio (the Order tab of the
  // Documentation landing page). The /docs/ landing lists pages in collection order, so this sort
  // is the order on screen. Title breaks ties between pages with no rank.
  query: groq`*[_type == "sitePage" && defined(page.slug.current)] | order(orderRank asc, page.title asc) ${SITE_PAGE_PROJECTION}`,
};
