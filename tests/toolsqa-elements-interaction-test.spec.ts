import { test, expect } from "@playwright/test";

// call FAKER inside of the spec file -
import { faker, fakerEN_GB } from "@faker-js/faker";

// Hook created below, because all tests navigate to homepage and then click 'Elements' link
test.beforeEach("test", async ({ page }) => {
  await page.goto("https://demoqa.com/");
  await page.getByRole("link", { name: "Elements" }).click();
});

test("Text Box fill in the fields and click Submit", async ({ page }) => {
  await page.getByRole("link", { name: "Text Box" }).click();
  await page
    .getByRole("textbox", { name: "Full Name" })
    .fill("This is the full Name test");
  const textbox = page.getByRole("textbox", { name: "Full Name" });
  await expect(textbox).toHaveValue("This is the full Name test");

  await page
    .getByRole("textbox", { name: "name@example.com" })
    .fill("testers@testing.co.uk");
  const emailTextbox = page.getByRole("textbox", { name: "name@example.com" });
  await expect(emailTextbox).toHaveValue("testers@testing.co.uk");

  await page
    .getByRole("textbox", { name: "Current Address" })
    .fill("45 Nowhere Street, Middle of Nowhere, West nobody, CV4 5NL");
  const currentAddressTextbox = page.getByRole("textbox", {
    name: "Current Address",
  });
  await expect(currentAddressTextbox).toHaveValue(
    "45 Nowhere Street, Middle of Nowhere, West nobody, CV4 5NL",
  );

  await page.locator("#permanentAddress").fill("Perm address TEST");
  const permanentAddressTextbox = page.locator("#permanentAddress");
  await expect(permanentAddressTextbox).toHaveValue("Perm address TEST");

  await page.getByRole("button", { name: "Submit" }).click();
});

test("check boxes", async ({ page }) => {
  await page.getByRole("link", { name: "Check Box" }).click();
  await page.getByRole("checkbox", { name: "Select Home" }).click();
  // Add assertion that selection confirmation message is displayed
  await expect(page.locator(':text-is("You have selected :")')).toHaveText(
    "You have selected :",
  );
  await page.locator(".rc-tree-switcher").click();
  await page
    .locator(".rc-tree-switcher.rc-tree-switcher_close")
    .first()
    .click();
});

test("Radio button selection", async ({ page }) => {
  await page.getByRole("link", { name: "Radio Button" }).click();
  await page.getByRole("radio", { name: "Yes" }).click();
  // Add assertion that 'Yes' radio button has been selected
  await expect(page.getByText("You have selected")).toContainText("Yes");
  await page.getByRole("radio", { name: "Impressive" }).click();
  // Add assertion that 'Impressive' radio button has been selected
  await expect(page.getByText("You have selected")).toContainText("Impressive");
});

test.describe("Web tables automation tests", () => {
  test("Search field results", async ({ page }) => {
    await page.getByRole("link", { name: "Web Tables" }).click();
  });

 // test("Buttons testing", async ({ page }) => {
  //  await page.getByRole("link", { name: "Buttons" }).click();
  //  await page.getByRole("button", { name: "Double Click Me" }).dblclick();
    // Assert the button has been double clicked by confirming the text on the page
  //  await expect(page.getByText("You have done a double click")).toBeVisible();
  //  page.reload();
  //  await page
  //    .getByRole("button", { name: "Right Click Me" })
   //   .click({ button: "right" });
    // Assert the button has been double clicked by confirming the text on the page
   // await expect(page.getByText("You have done a right click")).toBeVisible();
    //page.reload();
    // assert page has reloaded and the button is visible again
   //await expect(page.getByRole("button", { name: "Click Me", exact: true })).toBeVisible();
    // click on the 'click me' button -
   //await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    // Assert 'click me' button has been clicked by confirming the text on the page
   //await expect(page.getByText("You have done a dynamic click")).toBeVisible();
  });

  // NEW TEST !!! - this wont use the hook above, so go to homepage and then select links
  test("Student Reg' form E2E test - has text fields, radio buttons, checkboxes, date pickers, file uploads and dropdown menus", async ({page,}) => {

    // create a Const for the first and last names -
    const randomName = faker.person.firstName()
    const randomLastName = faker.person.lastName()
    // Create a const for the email -
    const randomEmail = faker.internet.email()
    // Const for a random phone number too?
    const randomPhoneNumber = faker.string.numeric(10)
    const randomAddress = fakerEN_GB.location.postalAddress()

    await page.goto("https://demoqa.com/");
    await page.getByRole("link", { name: "Elements" }).click();
    await page.getByText("Forms").click();
    await page.getByRole("link", { name: "Practice Form" }).click();
    // Assert correct page has loaded by header text -
    await expect(page.getByText("Student Registration Form")).toBeVisible();

    // click on the first name and last name text boxes and fill in with random names generated by FAKER
    await page.getByRole("textbox", { name: "First Name" }).fill(randomName);
    await page.getByRole("textbox", { name: "Last Name" }).fill(randomLastName);
    // click on the email text box and fill in with random email generated by FAKER
    await page.getByRole('textbox', { name: 'name@example.com' }).fill(randomEmail);
    // click on the mobile number text box and fill in with random phone number generated by FAKER
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill(randomPhoneNumber);

    await page.getByRole("textbox", { name: "First Name" }).fill("FIRST_NAME_TESTING");
    await page.getByRole("textbox", { name: "Last Name" }).fill("LAST_NAME_TESTING");
    //Assert values have been entered and are displaying
    await expect(page.locator('[id="firstName"]')).toHaveValue("FIRST_NAME_TESTING");
    await expect(page.locator('[id="lastName"]')).toHaveValue("LAST_NAME_TESTING");
    await page.getByRole("textbox", { name: "name@example.com" }).fill("thisisanemailtest@tester.com");
    // Assert text entered into email field is displaying
    await expect(page.locator('[id="userEmail"]')).toHaveValue("thisisanemailtest@tester.com");
     //radio button selector - ensure all options can be selected...then, pick final one
    await page.getByRole("radio", { name: "Male", exact: true }).click();
    await page.getByRole("radio", { name: "Female", exact: true }).click();
    await page.getByRole("radio", { name: "Other", exact: true }).click();
    await page.getByRole("radio", { name: "Male", exact: true }).click();

    // Mobile Phone Number - fill in with 10 digits ! - NOW using FAKER to generate a random 10 digit number
    //await page.getByRole("textbox", { name: "Mobile Number" }).pressSequentially("01206524111", { delay: 250 });

    // DATE PICKER !!!....used the playwright tool " Record new " to record the clicks !
    await page.locator("#dateOfBirthInput").click();
    await page.getByRole("combobox").nth(1).selectOption("1983");
    await page.getByRole("gridcell", { name: "Choose Monday, October 10th," });

    // Subjects - enter some text
    await page.locator(".subjects-auto-complete__input-container").click();
    await page
      .locator("#subjectsInput").pressSequentially("My subjects are Maths and English", { delay: 250 });

    // Hobbies Check boxes selectors, select and DESELECT to ensure both types of functionality work !
    await page.getByRole("checkbox", { name: "Sports" }).check();
    await page.getByRole("checkbox", { name: "Reading" }).check();
    await page.getByRole("checkbox", { name: "Music" }).check();
    await page.getByRole("checkbox", { name: "Music" }).uncheck();
    await page.getByRole("checkbox", { name: "Reading" }).uncheck();
    await page.getByRole("checkbox", { name: "Sports" }).uncheck();
    await page.getByRole("checkbox", { name: "Reading" }).check();

     // Upload a file - use the playwright tool "Record new" to record the clicks !await page.getByRole('button', { name: 'Choose File' }).setInputFiles('wallpaper-stars-0.jpg');
    //await page.goto('https://demoqa.com/automation-practice-form');
    // Error for below ? investigate later - "Error: File not found: wallpaper-stars-0.jpg"
    //await page.getByRole('button', { name: 'Choose File' }).setInputFiles('wallpaper-stars-0.jpg');

    // Enter a random address using FAKER
    await page.getByRole("textbox", { name: "Current Address" }).fill(randomAddress);

    // Select state and city from dropdowns....standard dropdown technique - 
    await page.locator('#state > .css-13cymwt-control > .css-hlgwow > .css-19bb58m').click();
    await page.getByRole('option', { name: 'NCR' }).click();
    await page.locator('#city > .css-13cymwt-control > .css-hlgwow > .css-19bb58m').click();
    await page.getByRole('option', { name: 'Delhi' }).click();

    // Lastly, click the submit button and assert that the confirmation modal has appeared
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

    // Click on Close button to close the modal
    await page.getByRole('button', { name: 'Close' }).click();

  });
});
