const BasePage = require("./BasePage.js");
const LoginBoxComponent = require("./LoginBox.component.js");

class LoginFormPage extends BasePage {
    constructor() {
        super("https://www.saucedemo.com/");
        this.loginBox = new LoginBoxComponent(); 
    }

}
module.exports = LoginFormPage;