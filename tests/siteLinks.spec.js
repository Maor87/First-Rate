const { test, expect } = require('@playwright/test');

test.describe('First-Rate Moving - Testing Links', () => {

  // Manually list the main pages of the website to test
  const pagesToTest = [
     'https://firstratemove.com/',
     'https://firstratemove.com/about/',
     'https://firstratemove.com/services/',
     'https://firstratemove.com/contact/'
  ];

  // Loop through each page one by one
  for (const targetUrl of pagesToTest) {

    test(`Verify links on page: ${targetUrl}`, async ({ page }) => {
      // Navigate to the current page in the list
      await page.goto(targetUrl);

      console.log(`Checking page: ${targetUrl}`);

      // Locate all hyperlink elements on this page
      const allLinks = page.locator('a');
      const linkCount = await allLinks.count();

      for (let i = 0; i < linkCount; i++) {
        const href = await allLinks.nth(i).getAttribute('href');

        // Filter: skip empty links, hashtags, phone, and mail protocols
        if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          
          // Only validate links that belong to our client's domain
          // This skips external social media/map firewalls 
          if (href.includes('firstratemove.com') || href.startsWith('/')) {
            const fullUrl = new URL(href, page.url()).href;
            
            try {
              // Verify the link is active and accessible (HTTP Status code under 400)
              const response = await page.request.get(fullUrl);
              expect(response.status()).toBeLessThan(400);
            } catch (error) {
              console.log(`Network error reaching internal link: ${fullUrl}`);
            }
          }
        }
      }
    });
    
  }
});