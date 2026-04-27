// RECTANGLE
function rectangle() {
    let l = document.getElementById("rectL").value;
    let w = document.getElementById("rectW").value;

    let area = l * w;
    let peri = 2 * (Number(l) + Number(w));

    document.getElementById("rectOut").innerText =
        "Area: " + area + " | Perimeter: " + peri;
}

// CIRCLE
function circle() {
    let r = document.getElementById("radius").value;

    let area = 3.14 * r * r;
    let circ = 2 * 3.14 * r;

    document.getElementById("circleOut").innerText =
        "Area: " + area.toFixed(2) + " | Circumference: " + circ.toFixed(2);
}

// SQUARE
function square() {
    let s = document.getElementById("side").value;

    let area = s * s;
    let peri = 4 * s;

    document.getElementById("squareOut").innerText =
        "Area: " + area + " | Perimeter: " + peri;
}

// TRIANGLE
function triangle() {
    let b = document.getElementById("base").value;
    let h = document.getElementById("height").value;

    let area = 0.5 * b * h;

    document.getElementById("triOut").innerText =
        "Area: " + area;
}

// PENTAGON
function pentagon() {
    let s = document.getElementById("pSide").value;
    let a = document.getElementById("pApothem").value;

    let peri = 5 * s;
    let area = (peri * a) / 2;

    document.getElementById("pentOut").innerText =
        "Area: " + area + " | Perimeter: " + peri;
}
// HEXAGON
function hexagon() {
    let s = document.getElementById("hSide").value;
    let a = document.getElementById("hApothem").value;

    let perimeter = 6 * s;
    let area = (perimeter * a) / 2;

    document.getElementById("hexOut").innerText =
        "Area: " + area + " | Perimeter: " + perimeter;
}