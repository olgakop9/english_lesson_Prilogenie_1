export default class AbstractView {

    render() {
        const tempNode = document.createElement('div');
        tempNode.innerHTML = this.getHTML();
        return tempNode.firstChild
    }

    getElement() {
        if(!this.element) {
            this.element = this.render();
        }

        return this.element;
    }

    getHTML() {
        return "<div></div>";
    }
}