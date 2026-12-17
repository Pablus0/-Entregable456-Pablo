import { Menu } from "./Menu.js";

const menu = new Menu();

const principales = document.getElementById("principales");
const postres = document.getElementById("postres");
const bebidas = document.getElementById("bebidas");

const menuPrincipal = document.getElementById("menu-principal");
const menuPostre = document.getElementById("menu-postre");
const menuBebida = document.getElementById("menu-bebida");
const contador = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

function ShowMenu() {
    menuPrincipal.textContent = "Todavía no has elegido un plato principal.";
    menuPostre.textContent = "Todavía no has elegido un postre.";
    menuBebida.textContent = "Todavía no has elegido una bebida.";

    for (let i = 0; i < menu.chosenDishes.length; i++) {
        let dish = menu.chosenDishes[i];

        if (dish.category === "principal") {
            menuPrincipal.textContent = "Plato principal: " + dish.name;
        } else if (dish.category === "postre") {
            menuPostre.textContent = "Postre: " + dish.name;
        } else if (dish.category === "bebida") {
            menuBebida.textContent = "Bebida: " + dish.name;
        }
    }

    contador.textContent = menu.chosenDishes.length + " / 3";
}

function ShowDishes() {
    principales.innerHTML = "";
    postres.innerHTML = "";
    bebidas.innerHTML = "";

    for (let i = 0; i < menu.dishes.length; i++) {
        let dish = menu.dishes[i];
        let li = dish.Show();

        dish.btn.addEventListener("click", function () {
            menu.selectDish(dish);
            ShowMenu();
        });

        if (dish.category === "principal") {
            principales.appendChild(li);
        } else if (dish.category === "postre") {
            postres.appendChild(li);
        } else if (dish.category === "bebida") {
            bebidas.appendChild(li);
        }

        for (let j = 0; j < menu.chosenDishes.length; j++) {
            if (menu.chosenDishes[j].category === dish.category &&
                menu.chosenDishes[j].number === dish.number) {
                dish.Check(true);

             
                menu.chosenDishes[j] = dish;
            }
        }
    }
}

function NewOptions() {
    menu.Random();
    ShowDishes();
    mensaje.textContent = "";
}

document.getElementById("random").addEventListener("click", function () {
    NewOptions();
});

document.getElementById("register").addEventListener("click", function () {
    if (menu.isComplete()) {
        menu.saveMenu();
        mensaje.textContent = "Menú guardado correctamente.";
    } else {
        mensaje.textContent = "Debes elegir un plato de cada categoría.";
    }
});

document.getElementById("borrar").addEventListener("click", function () {
    menu.clearMenu();
    ShowMenu();
    ShowDishes();
    mensaje.textContent = "El menú se ha borrado correctamente.";
});

menu.Random();
menu.loadMenu();
ShowDishes();
ShowMenu();
