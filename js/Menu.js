import { Dish } from "./Dish.js";

export class Menu {
    constructor(dishes = [], chosenDishes = []) {
        this.dishes = dishes;
        this.chosenDishes = chosenDishes;

        this.menuData = [
            [1, "principal", "plato1", "comida/comida1.png"],
            [2, "principal", "plato2", "comida/comida2.png"],
            [3, "principal", "plato3", "comida/comida3.png"],
            [4, "principal", "plato4", "comida/comida4.png"],
            [5, "principal", "plato5", "comida/comida5.png"],
            [6, "principal", "plato6", "comida/comida6.png"],
            [7, "principal", "plato7", "comida/comida7.png"],
            [8, "principal", "plato8", "comida/comida8.png"],
            [9, "principal", "plato9", "comida/comida9.png"],
            [10, "principal", "plato10", "comida/comida10.png"],
            [11, "postre", "postre1", "postre/postre1.png"],
            [12, "postre", "postre2", "postre/postre2.png"],
            [13, "postre", "postre3", "postre/postre3.png"],
            [14, "postre", "postre4", "postre/postre4.png"],
            [15, "postre", "postre5", "postre/postre5.png"],
            [16, "postre", "postre6", "postre/postre6.png"],
            [17, "postre", "postre7", "postre/postre7.png"],
            [18, "postre", "postre8", "postre/postre8.png"],
            [19, "postre", "postre9", "postre/postre9.png"],
            [20, "postre", "postre10", "postre/postre10.png"],
            [21, "bebida", "bebida1", "bebida/bebida1.png"],
            [22, "bebida", "bebida2", "bebida/bebida2.png"],
            [23, "bebida", "bebida3", "bebida/bebida3.png"],
            [24, "bebida", "bebida4", "bebida/bebida4.png"],
            [25, "bebida", "bebida5", "bebida/bebida5.png"]
        ];
    }

    Random() {
        let mainid1, mainid2, mainid3, mainid4;
        let postre1, postre2, postre3, postre4;
        let drink1, drink2;

        do {
            mainid1 = Math.floor(Math.random() * 10);
            mainid2 = Math.floor(Math.random() * 10);
            mainid3 = Math.floor(Math.random() * 10);
            mainid4 = Math.floor(Math.random() * 10);
        } while (
            mainid1 == mainid2 || mainid1 == mainid3 || mainid1 == mainid4 || mainid2 == mainid3 || mainid2 == mainid4 || mainid3 == mainid4
        );

        do {
            postre1 = Math.floor(Math.random() * 10) + 10;
            postre2 = Math.floor(Math.random() * 10) + 10;
            postre3 = Math.floor(Math.random() * 10) + 10;
            postre4 = Math.floor(Math.random() * 10) + 10;
        } while (
            postre1 == postre2 || postre1 == postre3 || postre1 == postre4 || postre2 == postre3 || postre2 == postre4 || postre3 == postre4
        );

        do {
            drink1 = Math.floor(Math.random() * 5) + 20;
            drink2 = Math.floor(Math.random() * 5) + 20;
        } while (drink1 == drink2);

        const seleccionados = [
            this.menuData[mainid1], this.menuData[mainid2],
            this.menuData[mainid3], this.menuData[mainid4],
            this.menuData[postre1], this.menuData[postre2],
            this.menuData[postre3], this.menuData[postre4],
            this.menuData[drink1], this.menuData[drink2]
        ];

        this.dishes = [];

        for (let i = 0; i < seleccionados.length; i++) {
            let item = seleccionados[i];
            this.dishes.push(new Dish(item[1], item[0], item[2], item[3]));
        }

        return this.dishes;
    }

    selectDish(dish) {
        let nuevosElegidos = [];

        for (let i = 0; i < this.dishes.length; i++) {
            if (this.dishes[i].category === dish.category) {
                this.dishes[i].Check(false);
            }
        }

        for (let i = 0; i < this.chosenDishes.length; i++) {
            if (this.chosenDishes[i].category !== dish.category) {
                nuevosElegidos.push(this.chosenDishes[i]);
            }
        }

        nuevosElegidos.push(dish);
        this.chosenDishes = nuevosElegidos;
        dish.Check(true);
    }

    isComplete() {
        return this.chosenDishes.length === 3;
    }

    saveMenu() {
        let datos = [];

        for (let i = 0; i < this.chosenDishes.length; i++) {
            let dish = this.chosenDishes[i];

            datos.push([
                dish.category,
                dish.number,
                dish.name,
                dish.image
            ]);
        }

        localStorage.setItem("miMenu", JSON.stringify(datos));
    }

    loadMenu() {
        let datos = localStorage.getItem("miMenu");

        if (datos !== null) {
            let guardados = JSON.parse(datos);
            this.chosenDishes = [];

            for (let i = 0; i < guardados.length; i++) {
                let item = guardados[i];

                this.chosenDishes.push(new Dish(
                    item[0], item[1], item[2], item[3]
                ));
            }
        }
    }

    clearMenu() {
        for (let i = 0; i < this.dishes.length; i++) {
            this.dishes[i].Check(false);
        }

        this.chosenDishes = [];
        localStorage.removeItem("miMenu");
    }
}
