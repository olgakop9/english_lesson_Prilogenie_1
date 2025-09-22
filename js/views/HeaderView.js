import AbstractView from "./AbstractView.js";

export default class HeaderView extends AbstractView {
    getHTML() {
        return `<header>
                    <a href="#index">Главная</a>
                    <a href="#statistic">Статистика</a>
                    <a href="#game">Игра</a>
                </header>`
    }
}