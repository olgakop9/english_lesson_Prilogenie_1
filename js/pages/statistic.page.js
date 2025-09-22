import HeaderView from "../views/HeaderView.js";
import TitleView from "../views/TitleView.js";
import Model from "../model/Model.js";

export default class StatisticPage {
    constructor() {
        this.headerView = new HeaderView();
        this.titleView = new TitleView('Вы вошли как ' + Model.getUsername());
    }

    render() {
        const pageContainer = document.createElement('DIV');
        pageContainer.insertAdjacentElement('afterbegin', this.headerView.getElement());
        pageContainer.insertAdjacentElement('afterbegin', this.titleView.getElement());

        return pageContainer;
    }

}