// Test script to verify Firecrawl API
import "dotenv/config";
import FirecrawlApp from "@mendable/firecrawl-js";

const firecrawl = new FirecrawlApp({
    apiKey: process.env.FIRECRAWL_API_KEY,
});

async function testFirecrawl() {
    console.log("🔑 API Key:", process.env.FIRECRAWL_API_KEY ? "Present" : "Missing");

    // Test with Walmart (more scraper-friendly than Amazon)
    const testUrl = "https://www.walmart.com/ip/Apple-AirPods-Pro-2nd-Generation-with-MagSafe-Case-USB-C/5020133099";

    try {
        console.log("🧪 Testing Firecrawl with URL:", testUrl);

        const result = await firecrawl.scrapeUrl(testUrl, {
            formats: ["extract"],
            extract: {
                prompt: "Extract the product name as 'productName', current price as a number as 'currentPrice', currency code as 'currencyCode', and product image URL as 'productImageUrl'",
                schema: {
                    type: "object",
                    properties: {
                        productName: { type: "string" },
                        currentPrice: { type: "number" },
                        currencyCode: { type: "string" },
                        productImageUrl: { type: "string" },
                    },
                    required: ["productName", "currentPrice"],
                },
            },
        });

        console.log("✅ Success! Full response:");
        console.log(JSON.stringify(result, null, 2));

        console.log("\n📦 Extracted data:");
        console.log(result.extract);

    } catch (error) {
        console.error("❌ Error:", error.message);
        console.error("Full error:", error);
    }
}

testFirecrawl();
