import PageLayoutView from "../views/layouts/PageLayoutView.js";
import LoginFormView from "../views/LoginFormView.js";
import Model from "../model/Model.js";

export default class LoginPage {
    constructor(update) {
        this.pageLayout = new PageLayoutView();
        this.loginFormView = new LoginFormView();
        this.loginFormView.setOnSubmitListener(this.login.bind(this));
        this.update = update;
    }

    render() {
        const layout = this.pageLayout.getElement();
        layout.insertAdjacentElement('afterbegin', this.loginFormView.getElement());

        return layout;
    }

    login(username) {
        Model.setUsername(username);
        window.location.hash = "#statistic";
    }

}