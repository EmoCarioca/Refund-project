const form = document.querySelector("form");
const vl = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");

const ul = document.querySelector("ul");
const expQnt = document.querySelector("aside header p span");
const tot = document.querySelector("aside header h2");

let regex = /\D/g;

vl.oninput = () => {
  let value = vl.value.replace(regex, "");
  value = Number(value) / 100;
  vl.value = formatBr(value);
};

function formatBr(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return value;
}

form.onsubmit = (e) => {
  e.preventDefault();
  const newExp = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: vl.value,
    created_at: new Date(),
  };

  console.log(newExp);
  addNew(newExp);
};

function addNew(newExp) {
  try {
    const expIte = document.createElement("li");
    expIte.classList.add("expense");
    const img = document.createElement("img");
    img.setAttribute("src", `img/${newExp.category_id}.svg`);
    img.setAttribute("alt", newExp.category_name);

    const div = document.createElement("div");
    div.classList.add("expense-info");

    const strong = document.createElement("strong");
    strong.textContent = newExp.expense;

    const category = document.createElement("span");
    category.textContent = newExp.category_name;

    const val = document.createElement("span");
    val.classList.add("expense-amount");
    val.textContent = newExp.amount;

    const imgd = document.createElement("img");
    imgd.classList.add("remove-icon");
    imgd.setAttribute("src", `/img/remove.svg`);
    imgd.setAttribute("alt", "remover");

    div.append(strong, category);

    expIte.append(img, div, val, imgd);
    formclear();
    ul.append(expIte);
    updt();
  } catch (error) {
    alert("nao foi possivel atualizar");
    console.log(error);
  }
}

function updt() {
  try {
    const items = ul.children;
    expQnt.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`;

    let total = 0;

    for (let item = 0; item < items.length; item++) {
      const itensAmount = items[item].querySelector(".expense-amount");
      let value = itensAmount.textContent
        .replace(/[^\d,]/g, "")
        .replace(",", ".");

      value = parseFloat(value);
      if (isNaN(value)) {
        return alert("Nao foi possivel calcular o total.");
      } else {
        total += Number(value);
      }
    }

    tot.textContent = total;

    const formatSymbol = document.createElement("small");
    formatSymbol.textContent = "R$";

    total = formatBr(total).toUpperCase().replace("R$", "");
    //limpa o html do elemento
    tot.innerHTML = "";
    // adiciona o simbolo e total
    tot.append(formatSymbol, total);
  } catch (error) {
    console.log(error);
    alert("Deu erro");
  }
}

ul.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-icon")) {
    const item = e.target.closest(".expense");
    item.remove();
  }
  updt();
});

function formclear() {
  expense.value = "";
  vl.value = "";
  category.value = "";

  expense.focus();
}
