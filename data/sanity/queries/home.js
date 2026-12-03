/** @format */
import groq from "groq";
import { PROJECT_CARD_PROJECTION } from "../projections/project/projectCardProjection.js";
import { FEATURED_IMAGE_PROJECTION } from "../projections/image/featuredImageProjection.js";

export const homeQuery = {
  id: "home",
  description:
    "Home page singleton (hero, value copy and statements, work, impact, organizations and recognition)",
  cacheDuration: process.env.SANITY_CACHE_DURATION || "1d",
  query: groq`*[_type == "home"] | order(_updatedAt desc)[0...1]{
    _id,
    _updatedAt,
    pageTitle,
    tagline,
    "videoSrc": backgroundVideo.asset->url,
    "videoPoster": backgroundPoster.asset->url,
    valuePropHeading,
    pageBody[]{
      ...,
      _type == "image" => {
        ...,
        "asset": asset->{
          "url": url,
          "description": description
        }
      },
      _type == "sub_section" => {
        ...,
        body[]{
          ...,
          _type == "image" => {
            ...,
            "asset": asset->{
              "url": url,
              "description": description
            }
          }
        }
      }
    },
    statements[]{
      subheading,
      body,
      "image": image->${FEATURED_IMAGE_PROJECTION}
    },
    recognitionHeading,
    recognitionBody,
    organizationsHeading,
    organizationsBody,
    workHeading,
    workBody[]{
      ...,
      _type == "image" => {
        ...,
        "asset": asset->{
          "url": url,
          "description": description
        }
      }
    },
    "featuredProjects": featuredProjects[]->${PROJECT_CARD_PROJECTION},
    impactHeading,
    impactBody[]{
      ...,
      _type == "image" => {
        ...,
        "asset": asset->{
          "url": url,
          "description": description
        }
      }
    },
  }`,
};
