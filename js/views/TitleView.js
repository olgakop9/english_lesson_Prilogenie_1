import AbstractView from "./AbstractView.js";

export default class TitleView extends AbstractView {
    constructor(title) {
        super();
        this.title = title
    }

    getHTML() {
        return `<h2> ${this.title} </h2>`
    }
}