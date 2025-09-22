class Model {
    constructor() {
        this.username = '';
    }

    getUsername() {
        return this.username;
    }

    setUsername(username) {
        this.username = username;
    }
}

export default new Model();