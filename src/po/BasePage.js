class BasePage {
    constructor(url) {
        this.url = url;
    }

    open() {
        return browser.url(this.url); // A more readable shortcut for opening the page
    }
}

module.exports = BasePage;