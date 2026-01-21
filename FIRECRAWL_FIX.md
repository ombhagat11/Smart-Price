# Firecrawl API Key Issue - How to Fix

## Problem
The Firecrawl API is returning a 401 error, which means the API key is either:
- Invalid
- Expired
- Not properly configured

## Solution Options

### Option 1: Get a New Firecrawl API Key (Recommended)

1. Go to https://firecrawl.dev
2. Sign up or log in to your account
3. Navigate to the API Keys section
4. Generate a new API key
5. Copy the new API key
6. Update your `.env` file:
   ```
   FIRECRAWL_API_KEY=your_new_api_key_here
   ```
7. Restart your development server

### Option 2: Check Your Current API Key

1. Log in to https://firecrawl.dev
2. Check if your current API key (`fc-947f148d31294d209513a78fc89706b8`) is still valid
3. Check if you have remaining credits
4. If the key is valid but you're out of credits, you may need to upgrade your plan

### Option 3: Use an Alternative Scraping Method

If you don't want to use Firecrawl (paid service), you can implement a free alternative using:
- Puppeteer (for browser automation)
- Cheerio (for HTML parsing)
- Playwright (for advanced scraping)

Would you like me to implement a free alternative scraping solution?

## Testing

After updating your API key, try adding a product again:
1. Paste a product URL (e.g., from Amazon, Walmart)
2. Click "Track Price"
3. Check the browser console for detailed error messages

## Current Error
The application is showing: "Failed to scrape product: No data extracted from URL"
This is because the Firecrawl API is rejecting requests due to the 401 authentication error.
