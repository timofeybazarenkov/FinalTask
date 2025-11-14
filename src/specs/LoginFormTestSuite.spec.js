import testData from "./parameterization/LoginData.json" assert {type: "json"};
import LoginFormPage from "../po/LoginForm.page.js";
const LoginPage = new LoginFormPage();

describe("Login Form test suite", () => {
    beforeEach(async () => {
        await LoginPage.open(); // Go to Login form page before every test in this suite.
    })

    it("UC-0 Test Login form opening", async () => {
        await expect(browser).toHaveTitle("Swag Labs"); // Test if the page can be opened by checking if the title is correct.
    });

    it("UC-1 Test Login form with empty credentials", async() => {
        const data = testData["invalid_username_user_data"]; // Given the data to enter in fields and to expect as result
        await LoginPage.loginBox.UsernameField.setValue(data.username); // Type the given username into the username field
        await LoginPage.loginBox.PasswordField.setValue(data.password); // Type the given password into the password field
        await LoginPage.loginBox.clear_username_field(); // Clear all text from the username field
        await LoginPage.loginBox.clear_password_field(); // Clear all text from the password field
        await LoginPage.loginBox.LoginButton.click(); // Submit the authorization data by clicking the login button
        await expect(LoginPage.loginBox.Error).toHaveText(expect.stringContaining(data.expected_return)); // Expect to include a given error message
    });

    it("UC-2 Test Login form with credentials by passing Username", async() => {
        const data = testData["invalid_password_user_data"]; // Given the data to enter in fields and to expect as result
        await LoginPage.loginBox.UsernameField.setValue(data.username); // Type the given username into the username field
        await LoginPage.loginBox.PasswordField.setValue(data.password); // Type the given password into the password field
        await LoginPage.loginBox.clear_password_field(); // Clear all text from the password field
        await LoginPage.loginBox.LoginButton.click(); // Submit the authorization data by clicking the login button
        await expect(LoginPage.loginBox.Error).toHaveText(expect.stringContaining(data.expected_return)); // Expect to include a given error message
    });

    it("UC-3 Test Login form with credentials by passing Username & Password", async() => {
        const data = testData["valid_user_data"]; // Given the data to enter in fields and to expect as result
        await LoginPage.loginBox.UsernameField.setValue(data.username); // Type the given username into the username field
        await LoginPage.loginBox.PasswordField.setValue(data.password); // Type the given password into the password field
        await LoginPage.loginBox.LoginButton.click(); // Submit the authorization data by clicking the login button
        await expect(browser).toHaveTitle(data.expected_return); // Expect to go to a page with a given title
    })

});