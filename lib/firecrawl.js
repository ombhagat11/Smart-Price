import FirecrawlApp from "@mendable/firecrawl-js";

const firecrawl = new FirecrawlApp({
  apiKey: process.env.FIRECRAWL_API_KEY,
});

export async function scrapeProduct(url) {
  try {
    console.log("🔍 Starting scrape for URL:", url);

    // Validate API key exists
    if (!process.env.FIRECRAWL_API_KEY) {
      throw new Error("FIRECRAWL_API_KEY is not configured in environment variables");
    }

    // Try with both extract and markdown formats for better data extraction
    const result = await firecrawl.scrapeUrl(url, {
      formats: ["extract", "markdown"],
      extract: {
        prompt:
          "You are extracting e-commerce product information. Find and extract: 1) The product title/name as 'productName', 2) The current selling price as a number (without currency symbols) as 'currentPrice', 3) The currency code (like USD, EUR, INR, GBP) as 'currencyCode', 4) The main product image URL as 'productImageUrl'. Look for price in common formats like $99.99, ₹1,999, €49.99, etc. Extract only the numeric value for currentPrice.",
        schema: {
          type: "object",
          properties: {
            productName: { type: "string", description: "The product title or name" },
            currentPrice: { type: "number", description: "Current price as a number without currency symbols" },
            currencyCode: { type: "string", description: "Currency code like USD, EUR, INR" },
            productImageUrl: { type: "string", description: "URL of the main product image" },
          },
          required: ["productName", "currentPrice"],
        },
      },
      timeout: 30000, // 30 second timeout
    });

    console.log("📦 Firecrawl full response:", JSON.stringify(result, null, 2));

    // Firecrawl returns data in result.extract
    let extractedData = result.extract;

    console.log("✅ Extracted data:", extractedData);

    // Check if extraction returned empty or invalid data
    if (!extractedData || !extractedData.productName || extractedData.productName === "") {
      console.error("❌ No product name extracted. Full result:", result);

      // Check if we have markdown content to provide better error message
      if (result.markdown) {
        console.log("📄 Markdown content available, but extraction failed");
        console.log("First 500 chars of markdown:", result.markdown.substring(0, 500));
      }

      throw new Error("Could not extract product information. The page might be blocking automated access or the product page format is not supported.");
    }

    if (!extractedData.currentPrice || isNaN(extractedData.currentPrice) || extractedData.currentPrice === 0) {
      console.error("❌ Invalid price extracted:", extractedData.currentPrice);
      throw new Error("Could not extract a valid price from the product page. The price might be hidden or in an unsupported format.");
    }

    // Set default currency if not extracted
    if (!extractedData.currencyCode || extractedData.currencyCode === "") {
      extractedData.currencyCode = "USD"; // Default to USD
      console.log("⚠️ Currency not detected, defaulting to USD");
    }

    return extractedData;
  } catch (error) {
    console.error("🚨 Firecrawl scrape error:", error);

    // Provide more helpful error messages based on error type
    if (error.statusCode === 401) {
      throw new Error("Firecrawl API key is invalid or expired. Please check your FIRECRAWL_API_KEY in the .env file or get a new key from https://firecrawl.dev");
    }

    if (error.statusCode === 402 || error.message.includes("credits")) {
      throw new Error("Firecrawl API credits exhausted. Please upgrade your plan at https://firecrawl.dev");
    }

    if (error.statusCode === 429 || error.message.includes("rate limit")) {
      throw new Error("Rate limit reached. Please try again in a few minutes.");
    }

    if (error.message.includes("timeout")) {
      throw new Error("Request timed out. The website might be slow or blocking requests.");
    }

    if (error.message.includes("API key")) {
      throw new Error("Firecrawl API key is invalid or missing. Please check your configuration.");
    }

    throw new Error(`Failed to scrape product: ${error.message}`);
  }
}
