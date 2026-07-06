import { KomerzaClient } from 'komerza-sdk';

export const komerza = new KomerzaClient({
  apiKey: process.env.KOMERZA_API_KEY || "dummy_key_to_prevent_crash",
  userAgent: "FluxWebsite/1.0",
});

export async function getProducts() {
  try {
    if (!process.env.KOMERZA_API_KEY) {
      console.warn("KOMERZA_API_KEY is not set. Falling back to mock products.");
      return null;
    }
    const storesResponse = await komerza.stores.list();
    if (!storesResponse || storesResponse.length === 0) {
      console.warn("No Komerza stores found for the provided API key.");
      return null;
    }
    const store = storesResponse[0];
    const storeResource = komerza.store(store.id);

    const productsResponse = await storeResource.products.list();
    return productsResponse.data.map(p => ({
      ...p,
      imageUrl: p.imageNames && p.imageNames.length > 0
        ? `https://user-generated-content.komerza.com/${p.imageNames[0]}`
        : null
    }));
  } catch (error) {
    console.error("Failed to fetch products from Komerza:", error);
    return null;
  }
}

export async function getStoreDetails() {
  try {
    if (!process.env.KOMERZA_API_KEY) return null;
    const storesResponse = await komerza.stores.list();
    if (!storesResponse || storesResponse.length === 0) return null;
    return storesResponse[0];
  } catch (error) {
    console.error("Failed to fetch store details:", error);
    return null;
  }
}
