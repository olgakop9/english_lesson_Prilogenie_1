import AbstractView from "./AbstractView.js";

export default class LoginFormView extends AbstractView {
    constructor() {
        super();
        this.getElement().querySelector('.login-btn').addEventListener('click', this.onSubmit.bind(this));
    }

    getHTML() {
        return `<div class="login-form">
                    <h2>Добро пожаловать!</h2>
                    <input class="login-input" type="text" />
                    <div class="login-btn">Войти</div>
                </div>`
    }

    onSubmit() {
        this.onSubmitListener(this.getElement().querySelector('.login-input').value);
    }

    setOnSubmitListener(callback) {
        this.onSubmitListener = callback;
    }
}