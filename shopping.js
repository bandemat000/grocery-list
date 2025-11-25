console.log("🍋", "🫑", "🍞", "🥩", "🥛", "🥣", "🦞", "🥪");

// grab the add btn element
const addBtn = document.querySelector("#add-btn");

//this function will add items to the users "cart"
const updateList = (event) => {
    const icon = event.target;
    icon.classList.toggle("bi-bag");
    icon.classList.toggle("bi-bag-check");
    icon.classList.toggle("in-cart");
}; //end of updateList

//this function wil remove the div
const removeItem = (event) => {
    const icon = event.target;
    icon.parentElement.remove();
} //end of remove item

// addbtn event listener
addBtn.addEventListener("click", () => {
    //get info from user
    const itemInput = document.querySelector("#item");
    const emojiSelect = document.querySelector("#department");

    const item = itemInput.value.trim();
    const emoji = emojiSelect.value;

    if(item){
        //now create the division
        const itemDiv = buildItem(emoji, item);
        //now add the div to the page
        document.querySelector(".right").append(itemDiv);
    } else {
        alert("Please enter grocery item name.");
    }


    //user features
    itemInput.value = "";
    itemInput.focus();
    emojiSelect.value = "🥣";

}); // end of addbtn event listener



// this function will build the html for each item
function buildItem(emoji, item){
    //create html elements
    const itemDiv = document.createElement("div");
    const emojiSpan = document.createElement("span");
    const itemSpan = document.createElement("span");
    const bagIcon = document.createElement("i");
    const trashIcon = document.createElement("i");

    //add text and class info
    itemDiv.className = "item";
    emojiSpan.className = "emoji";
    emojiSpan.innerText = emoji;
    itemSpan.className = "item-description";
    itemSpan.innerText = item;
    bagIcon.className = "bi bi-bag add-icon";
    trashIcon.className = "bi bi-trash delete-icon";
    //icon event listeners
    bagIcon.addEventListener("click", updateList);
    trashIcon.addEventListener("click", removeItem);

    //build the component
    itemDiv.append(emojiSpan, itemSpan, bagIcon, trashIcon);

    return itemDiv;

} //end of build item function