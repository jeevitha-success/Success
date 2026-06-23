/*
What is Plywright and how does it differ from Selenium?

Playwright is a modern end-to-end te(sting framework developed by Microsoft 
that supports Chromium,Firefox and Webkit browsers.
Key differences from Selenium

1.Auto-waits for elements to be actionable before performing actions.
2.Built-in support for modern web features(iframes,shadowDOM,web components)
3.Native support multiple browser contexts and pages
4.Better handling of dynamic content with built-in wait mechanisms.
5.Single API for all browsers without needing browser-specific drivers

*/
//2.How do you handle multiple browser contexts in Playwright?
import {test,chromium} from '@playwright/test'

test('multiple contexts example',async()=>{
  const browser=await chromium.launch()

  //Create two independent browser contexts
  const context1=await browser.newContext()
  const content2=await browser.newContext()

  const page1=await context1.newPage()
  const page2=await content2.newPage()

  //Each context has ondependent cookies/storage
  await page1.goto("https://www.amazon.in")
  await page2.goto("https://www.makemytrip.com")
  await context1.close()
  await content2.close()
  await browser.close()
})

/*
3.Explain Playwright's auto-waiting mechanism?
Playwright automatically waits for elements to be actionable before performing actions.It checks
1.Element is attached to DOM
Element is visible
Element is stable(not animating)
Element receives events(not obscured)
Element is enabled (for interactive elements)

This eliminates most explicit waits and reduces flakiness in tests.
*/

//4.How do you handle iframes in Playwright?



/*
What are locator strategies in Playwriht and which is recommended?
Playwright supports multiple locator strategies

page.getByRole()-Recommended(accessibility-focused)
page.getByText()-For visible text
page.getByLabel()-For form fields with labels
page.getByPlaceholder()-For input placeholders
page.getByTestId()-For data-testid attributes
page.locator()-CSS/Xpath selectors (last resort)
Recommended priority:Role->Label->Placeholder->Text->TestId->CSS/Xpath

*/


/*

…or create a new repository on the command line
echo "# Success" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/jeevitha-success/Success.git
git push -u origin main



…or push an existing repository from the command line
git remote add origin https://github.com/jeevitha-success/Success.git
git branch -M main
git push -u origin main



*/