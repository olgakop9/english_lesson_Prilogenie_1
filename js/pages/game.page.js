import HeaderView from "../views/HeaderView.js";
import TitleView from "../views/TitleView.js";


export default class GamePage {
    constructor() {
        this.headerView = new HeaderView();
        this.titleView = new TitleView('Страница Игры');
    }

    render() {
        const pageContainer = document.createElement('DIV');
        pageContainer.insertAdjacentElement('afterbegin', this.headerView.getElement());
        pageContainer.insertAdjacentElement('afterbegin', this.titleView.getElement());

        return pageContainer;
    }

}