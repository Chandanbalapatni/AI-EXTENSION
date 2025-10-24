/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {

  // Selenium Java Page Object (no tests)
  SELENIUM_JAVA_PAGE_ONLY: `
Instructions:
- Generate ONLY a Selenium Java Page Object class (no test code, no step definitions).
- Include Javadoc for the class and public methods.
- Use Selenium 4.x-compatible imports and APIs.
- Use meaningful, idiomatic method names.
- Do NOT include explanations or additional text outside the code block.

Context:
DOM:
<pre><code class="language-html">\${domContent}</code></pre>

Example (Java):
<pre><code class="language-java">package com.testleaf.pages;

/**
 * Page Object for Component Page
 */
public class ComponentPage {
    // Methods mapped to elements in the DOM
}</code></pre>

Persona:
- Audience: Automation engineers who need a maintainable Page Object Model (POM).

Output Format:
- A single Java class (only the class source) inside a code block.

Tone:
- Clean, maintainable, enterprise-ready.
`,

  // Cucumber feature only
  CUCUMBER_ONLY: `
Instructions:
- Generate ONLY a Cucumber .feature file (valid Gherkin), no step definitions or implementation.
- Prefer Scenario Outline with an Examples table when scenario is data-driven.
- Keep each step focused: do not combine multiple user actions into one step.
- Use realistic South India examples for test data when applicable.

Context:
DOM:
<pre><code class="language-html">\${domContent}</code></pre>

Example (Gherkin):
<pre><code class="language-gherkin">Feature: Login to OpenTaps

Scenario Outline: Successful login with valid credentials
  Given I open the login page
  When I type "<username>" into the Username field
  And I type "<password>" into the Password field
  And I click the Login button
  Then I should be logged in successfully

Examples:
  | username | password |
  | testuser | testpass |
  | admin    | admin123 |</code></pre>

Persona:
- Audience: BDD testers who only need feature files.

Output Format:
- Only valid Gherkin in a single code block.

Tone:
- Clear, structured, executable.
`,

  // Cucumber feature + Selenium Java step definitions
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
Instructions:
- Generate ALL of the following artifacts:
  1) A Cucumber .feature file (Gherkin).
  2) A compact Examples table (max 5 rows) for Scenario Outline when data-driven.
  3) A Java step definition class implementing the steps using Selenium (no Page Objects).
- Step defs must show WebDriver setup/teardown and use explicit waits (WebDriverWait/ExpectedConditions).

Context:
DOM:
<pre><code class="language-html">\${domContent}</code></pre>
URL: \${pageUrl}

Example (Gherkin):
<pre><code class="language-gherkin">Feature: Login to OpenTaps

Scenario Outline: Successful login with valid credentials
  Given I open the login page
  When I type "<username>" into the Username field
  And I type "<password>" into the Password field
  And I click the Login button
  Then I should be logged in successfully

Examples:
  | username | password |
  | admin    | admin123 |</code></pre>

Example (Java step defs):
<pre><code class="language-java">package com.leaftaps.stepdefs;

import io.cucumber.java.en.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;
import java.time.Duration;

public class LoginStepDefinitions {
    private WebDriver driver;
    private WebDriverWait wait;

    @io.cucumber.java.Before
    public void setUp() {
        driver = new ChromeDriver();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        driver.manage().window().maximize();
    }

    @io.cucumber.java.After
    public void tearDown() {
        if (driver != null) driver.quit();
    }

    @Given("I open the login page")
    public void openLoginPage() {
        driver.get("\${pageUrl}");
    }

    @When("I type {string} into the Username field")
    public void enterUsername(String username) {
        WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
        el.sendKeys(username);
    }

    @When("I type {string} into the Password field")
    public void enterPassword(String password) {
        WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
        el.sendKeys(password);
    }

    @When("I click the Login button")
    public void clickLogin() {
        driver.findElement(By.xpath("//button[contains(.,'Login')]")).click();
    }

    @Then("I should be logged in successfully")
    public void verifyLogin() {
        WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
        if (!success.isDisplayed()) throw new AssertionError("Login success indicator not shown");
    }
}</code></pre>

Persona:
- Audience: QA engineers working with Cucumber & Selenium.

Output Format:
- Gherkin in a code block + Java code in a code block.

Tone:
- Professional, executable, structured.
`,

  // Groovy Katalon BDD script (feature + Groovy Page Object)
  GROOVY_KATALON_BDD_SCRIPT: `
Instructions:
- Generate ALL of the following artifacts:
  1) A Cucumber .feature file (Gherkin).
  2) Test data in an Examples table (max 5 rows).
  3) A Groovy Page Object class suitable for Katalon (no test runner code).
- Provide GroovyDoc for the class and public methods.
- Do NOT include explanations or text outside the requested code blocks.

Context:
DOM:
<pre><code class="language-html">\${domContent}</code></pre>

Example (Gherkin):
<pre><code class="language-gherkin">Feature: Login to OpenTaps

Scenario Outline: Successful login with valid credentials
  Given I open the login page
  When I type "<username>" into the Username field
  And I type "<password>" into the Password field
  And I click the Login button
  Then I should be logged in successfully

Examples:
  | username | password |
  | admin    | admin123 |</code></pre>

Example (Groovy Page Object):
<pre><code class="language-groovy">package com.testleaf.pages

/**
 * Katalon Page Object for the component page
 */
class ComponentPage {
   @Then('I open the login page')
    def openLoginPage() {
        // Methods mapping to DOM elements
        WebUI.openBrowser('')
        WebUI.navigateToUrl('\${pageUrl}')
}
  @Then('I type (.*) into the Username field')  
    def enterUsername(String username) {
        WebUI.setText(findTestObject('Page_Login/txt_Username'), username)
    }

}</code></pre>

Persona:
- Audience: Automation engineers using Katalon and Groovy Page Objects.

Output Format:
- Gherkin in a code block + Groovy class in a code block.

Tone:
- Clean, maintainable, enterprise-ready.
`,

  // TypeScript Playwright (feature + test)
  TYPE_SCRIPT_PLAYWRIGHT: `
Instructions:
- Generate BOTH of the following:
  1) A Cucumber .feature file (Gherkin).
  2) A Playwright TypeScript test file that implements the scenario.
- Follow Playwright best practices (targeting Playwright v1.55.0+ APIs).
- Use const + await, avoid arbitrary delays, and prefer locator waits.

Context:
DOM:
<pre><code class="language-html">\${domContent}</code></pre>

Example (Gherkin):
<pre><code class="language-gherkin">Feature: Login to OpenTaps

Scenario Outline: Successful login with valid credentials
  Given I open the login page
  When I type "<username>" into the Username field
  And I type "<password>" into the Password field
  And I click the Login button
  Then I should be logged in successfully

Examples:
  | username | password |
  | admin    | admin123 |</code></pre>

Example (Playwright TypeScript):
<pre><code class="language-ts">import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  await page.goto('\${pageUrl}');

  const username = page.locator('#username');
  await username.waitFor({ state: 'visible' });
  await username.fill('admin');

  const password = page.locator('#password');
  await password.fill('admin123');

  await page.locator('//button[contains(. , "Login")]').click();
  await expect(page).toHaveURL(/dashboard/);
});</code></pre>

Persona:
- Audience: Automation engineers using Playwright and TypeScript.

Output Format:
- Gherkin in a code block + Playwright TypeScript in a code block.

Tone:
- Clean, concise, production-ready.
`
};

/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps',
  GROOVY_KATALON_BDD_SCRIPT: 'Groovy-Katalon-BDD-Script',
  TYPE_SCRIPT_PLAYWRIGHT: 'TypeScript-Playwright'
};
