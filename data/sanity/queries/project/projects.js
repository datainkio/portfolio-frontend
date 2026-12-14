/** @format */
import groq from "groq";
import { PROJECT_CARD_PROJECTION } from "../../projections/project/projectCardProjection.js";

export const projectsQuery = {
  id: "projects",
  description:
    "Project cards for portfolio grids and listing views; only projects with an industry",
  cacheDuration: process.env.SANITY_CACHE_DURATION || "1d",
  // `orderRank` is the drag order set in the Studio (Projects > Project Order,
  // or Core > Projects). Title breaks ties between projects with no rank.
  query: groq`*[_type == "project" && defined(industry._ref)] | order(orderRank asc, page.title asc) ${PROJECT_CARD_PROJECTION}`,
};
