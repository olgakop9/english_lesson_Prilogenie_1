import router from "./router.js";

export default class Controller {
    constructor(selector) {
        this.appNode = document.querySelector(selector);
        this.getRoute();
        this.update();

        window.addEventListener('hashchange', () => {
            this.getRoute();
            this.update();
        })
    }

    getRoute() {
        this.hashLink = window.location.hash ? window.location.hash.slice(1) : 'index';
        this.route = router[this.hashLink];
        this.page = new this.route.pageClass(this.update.bind(this));
    }
     
    update() {
        this.appNode.textContent = '';
        this.appNode.insertAdjacentElement('afterbegin', this.page.render());
    }
}