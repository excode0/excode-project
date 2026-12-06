import { blogPosts, faqs, portfolio, serviceDetails, stats, team, testimonials } from "@/mocks/content";
import type { ServiceSlug } from "@/lib/constants";
import { simulate } from "./api-client";

export async function getServices() {
  return simulate(serviceDetails, 120);
}

export async function getServiceBySlug(slug: ServiceSlug) {
  return simulate(serviceDetails.find((service) => service.slug === slug) ?? null, 120);
}

export async function getPortfolio() {
  return simulate(portfolio, 140);
}

export async function getPortfolioBySlug(slug: string) {
  return simulate(portfolio.find((item) => item.slug === slug) ?? null, 100);
}

export async function getTeam() {
  return simulate(team, 100);
}

export async function getTestimonials(limit?: number) {
  return simulate(limit ? testimonials.slice(0, limit) : testimonials, 100);
}

export async function getBlogPosts() {
  return simulate(blogPosts, 120);
}

export async function getBlogPostBySlug(slug: string) {
  return simulate(blogPosts.find((post) => post.slug === slug) ?? null, 100);
}

export async function getFaqs() {
  return simulate(faqs, 80);
}

export async function getStats() {
  return simulate(stats, 80);
}

export async function getHomeContent() {
  const [featuredTestimonials, featuredPortfolio, members] = await Promise.all([
    getTestimonials(6),
    getPortfolio(),
    getTeam(),
  ]);
  return {
    testimonials: featuredTestimonials,
    portfolio: featuredPortfolio.filter((item) => item.featured).slice(0, 3),
    team: members,
  };
}
