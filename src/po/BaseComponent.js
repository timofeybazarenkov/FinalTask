class BaseComponent {
    constructor(rootSelector) {
        this.rootSelector = rootSelector;
    }

    get rootEl() {
        return $(this.rootSelector); // Locator of the root element
    }
}

module.exports = BaseComponent;