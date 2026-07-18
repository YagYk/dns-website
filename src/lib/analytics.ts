"use client";

// Define the shape of our analytics data
export interface ProductDemandEvent {
  productId: string;
  productName: string;
  clicks: number;
  lastClicked: string;
}

const STORAGE_KEY = "dns_analytics_demand";

/**
 * Log a click for a specific product when a user asks for a price or sets a notification.
 */
export function trackProductClick(productId: string, productName: string) {
  if (typeof window === "undefined") return;

  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    const data: Record<string, ProductDemandEvent> = rawData ? JSON.parse(rawData) : {};

    if (data[productId]) {
      data[productId].clicks += 1;
      data[productId].lastClicked = new Date().toISOString();
    } else {
      data[productId] = {
        productId,
        productName,
        clicks: 1,
        lastClicked: new Date().toISOString(),
      };
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to track analytics event:", error);
  }
}

/**
 * Retrieve the ranked list of products based on clicks.
 */
export function getDemandAnalytics(): ProductDemandEvent[] {
  if (typeof window === "undefined") return [];

  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    const data: Record<string, ProductDemandEvent> = rawData ? JSON.parse(rawData) : {};
    
    return Object.values(data).sort((a, b) => b.clicks - a.clicks);
  } catch (error) {
    console.error("Failed to read analytics data:", error);
    return [];
  }
}

/**
 * Clear all local analytics (for testing)
 */
export function clearAnalytics() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
