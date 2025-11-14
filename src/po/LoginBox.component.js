const BaseComponent = require("./BaseComponent");

class LoginBoxComponent extends BaseComponent {
    constructor() {
        super(".login-box");
    }

    get UsernameField() {
        return this.rootEl.$("//input[@id='user-name']"); // Locator of the username field
    }

    get PasswordField() {
        return this.rootEl.$("//input[@id='password']"); // Locator of the password field
    }

    get LoginButton() {
        return this.rootEl.$("//input[@id='login-button']"); // Locator of the username field
    }

    get Error() {
        return this.rootEl.$("//div[contains(@class,'error-message-container')]//h3"); // Locator of the error message header, allowing easy access to the error message text
    }

    async clear_field(field) { // Since entered values do not properly reset with setValue() and clearValue(), this is done by simulating a manual clearing of the fields
        await field.click(); //Selecting the field by clicking on it
        await browser.keys(["Control","a"]); // Pressing a hot-key to select all text in the field
        await browser.keys(["Backspace"]); // Pressing backspace to erase all of the selected text
    }

    async clear_username_field() {
        await this.clear_field(this.UsernameField) // A shortcut function to clear username field
    }

    async clear_password_field() {
        await this.clear_field(this.PasswordField) // A shortcut function to clear password field
    }
}

module.exports = LoginBoxComponent;