const form = document.getElementById("form");
const name = document.getElementById("name");
const lastname = document.getElementById("lastname");
const dadName = document.getElementById("dadName");
const phone = document.getElementById("phone");
const birthday = document.getElementById("birthday");
const address = document.getElementById("address");
const submitBtn = document.getElementById("submitBtn");
const list = document.getElementById("list");
let editedData = {};
let newData = "";
let editId = false;
window.addEventListener("DOMContentLoaded", () => {
  render();
});
form.onsubmit = (e) => {
  e.preventDefault();

  if (e.target[0].value == "") {
    alert("enter name");
    return;
  }
  if (e.target[1].value == "") {
    alert("enter lastName");
    return;
  }
  if (e.target[2].value == "") {
    alert("enter patronymics");
    return;
  }
  if (e.target[3].value == "") {
    alert("enter phone");
    return;
  }
  if (e.target[4].value == "") {
    alert("enter birthday");
    return;
  }
  if (e.target[5].value == "") {
    alert("enter address");
    return;
  }

  const oldData = JSON.parse(localStorage.getItem("data")) || [];
  let data = [...oldData];

  if (editId) {
    data = data.map((item) => {
      if (item.id == editId) {
        return {
          ...item,
          name: e.target[0].value,
          lastName: e.target[1].value,
          dadName: e.target[2].value,
          phone: e.target[3].value,
          birthday: e.target[4].value,
          address: e.target[5].value,
        };
      }
      return item;
    });
    editId = "";
    submitBtn.innerHTML = "Сохранить";
  } else {
    const newData = {
      id: Date.now(),
      name: e.target[0].value,
      lastName: e.target[1].value,
      dadName: e.target[2].value,
      phone: e.target[3].value,
      birthday: e.target[4].value,
      address: e.target[5].value,
    };
    data.push(newData);
  }

  localStorage.setItem("data", JSON.stringify(data));
  const stored = JSON.parse(localStorage.getItem("data"));
  console.log("stored", stored);
  form.reset();
  render();
};

const date = Date.now();
console.log(
  new Date(date).toLocaleString("default", { month: "long" }),
  new Date(date).getDate(),
  new Date(date).getUTCFullYear(),
  new Date(date).getHours(),
  new Date(date).getMinutes()
);
function edit(id) {
  let data = JSON.parse(localStorage.getItem("data")) || [];
  const edited = data.find((item) => item.id == id);
  if (!edited) return;

  submitBtn.innerHTML = "Редактировать";
  name.value = edited.name;
  lastname.value = edited.lastName;
  dadName.value = edited.dadName;
  phone.value = edited.phone;
  birthday.value = edited.birthday;
  address.value = edited.address;

  editId = id;
  render()
}
function deleted(id) {
  let data = JSON.parse(localStorage.getItem("data")) || [];

  data = data.filter((item) => item.id != id);
  localStorage.setItem("data", JSON.stringify(data));
  render();
  console.log(data);
}

function render() {
  const stored = JSON.parse(localStorage.getItem("data")) || [];
  console.log("render", stored);

  list.innerHTML = stored
    ?.map((info) => {
      return `<tr class="patients">
                  <td
                    class="align-middle pb-[12px] pt-[12px] border-b-[1px] border-b-[#EFEFEF]"
                  >
                    <div class="flex flex-col gap-[4px] pl-[12px]">
                      <div
                        class="font-[700] text-[15px] leading-[24px] text-[#1A1D1F]"
                      >
                        ${info.name}
                      </div>
                      <div> ${info.phone}</div>
                    </div>
                  </td>
                  <td class="align-middle">
                    <div
                      class="inline-block py-[4px] px-[8px] bg-[#EFEFEF] rounded-[6px]"
                    >
                      <div
                        class="font-[700] text-[15px] leading-[24px] text-[#1A1D1F]"
                      >
                        *** UZS
                      </div>
                    </div>
                  </td>
                
                  <td
                    class="font-[600] text-[14px] leading-[24px] text-[#6F767E] align-middle"
                  >
                   ${new Date(info.id).toLocaleString("default", {
                     month: "long",
                   })} ${new Date(info.id).getDate()},
                   ${new Date(info.id).getUTCFullYear()} в ${new Date(
        info.id
      ).getHours()}:${new Date(info.id).getMinutes()}
                  </td>
                  <td class="opacity-[0%] show align-middle">
                    <div
                      class="flex flex-row gap-[16px] justify-end p-[12px] items-center"
                    >
                      <img src="./assets/icons/calendarEdit.svg"  alt="" />
                      <img src="./assets/icons/edit.svg" onclick="edit(${
                        info.id
                      })" alt="" />
                      <img src="./assets/icons/delete.svg" onclick="deleted(${
                        info.id
                      })" alt="" />
                    </div>
                  </td>
                </tr>`;
    })
    .join("");
}
