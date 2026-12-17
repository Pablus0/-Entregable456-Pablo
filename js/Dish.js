export class Dish {
    constructor(category, number, name, image) {
        this.category = category;
        this.number = number;
        this.name = name;
        this.image = image;
    }

    Show() {
        const li = document.createElement("li");
        const btn = document.createElement("button");

        btn.innerHTML = `<img src="${this.image}"> ${this.name}`;

        li.appendChild(btn);

        this.btn = btn;
        return li;
    }

    Check(isSelected) {
        if (isSelected) {
            this.btn.classList.add("selected");
        } else {
            this.btn.classList.remove("selected");
        }
    }
}
