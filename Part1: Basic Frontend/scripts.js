const dropdownMenuItems = [
    { name: "Bat dong san nha dat quan 1", icon: "🏠", items: ["Nha dat ban", "Nha dat cho thue", "Can ho chung cu"] },
    { name: "Xe co di lai", icon: "🚗", items: ["Xe may", "Xe tay ga", "Xe dap"] },
    { name: "Do dien tu", icon: "📱", items: ["Dien thoai", "Laptop", "Tivi"] },
    { name: "Thoi trang", icon: "👗", items: ["Ao", "Quan", "Giay"] },
    { name: "Viec lam", icon: "🍼", items: ["Full time", "Part time", "Freelance"] },
    { name: "Dich vu", icon: "🛠️", items: ["Sua chua", "Van chuyen", "Lau nha"] },
    { name: "Nha cua", icon: "🏡", items: ["Noi that", "Trang tri", "Ke bep"] },
    { name: "Me va be", icon: "🤱", items: ["Trang phuc", "Do choi", "Sua bot"] },
    { name: "The thao", icon: "⚽", items: ["Giay the thao", "Quay vot", "Dung cu"] },
    { name: "Du lich", icon: "✈️", items: ["Tour trong nuoc", "Tour ngoai nuoc", "Khach san"] },
    { name: "Van Phong", icon: "📚", items: ["May in", "Ghe ban", "Laptop"] },
    { name: "Thu cung", icon: "🐶", items: ["Cho", "Meo", "Co"] },
    { name: "Giai tri", icon: "🎮", items: ["Game", "Phim", "Nhac"] },
]


// Persist menu items to localStorage (only set if not already present)
if (localStorage.getItem('dropdownMenuItems')) {
    localStorage.removeItem('dropdownMenuItems');
    localStorage.setItem('dropdownMenuItems', JSON.stringify(dropdownMenuItems));
}


document.addEventListener('DOMContentLoaded', () => {
    const stored = JSON.parse(localStorage.getItem('dropdownMenuItems') || '[]');
    const trigger = document.getElementById('dropdown-trigger');
    const menu = document.getElementById('dropdown-menu');
    const list = menu ? menu.querySelector('ul') : null;
    const sub_menu = document.getElementById('dropdown-submenu');
    const sub_list = sub_menu ? sub_menu.querySelector('ul') : null;

    const area_select = document.getElementById('area-select');

    if (!menu) {
        console.warn('No element with id "dropdown-menu" found. Add a menu container with that id to render the menu items.');
        return;
    }

    const closeAllMenus = () => {
        menu.classList.remove('show');
        sub_menu.classList.remove('show');
    };

    // Render menu items into the dropdown
    function renderMenu(items, parent, sub = null) {
        items.forEach(element => {
            const li = document.createElement('li');

            li.innerHTML = `
                <button>
                    <span>${element.icon ? element.icon : ''}</span>
                    <span>${element.name ? element.name : element}</span>
                </button>
            `;
            if (sub != null) {
                li.addEventListener('mouseenter', () => {
                    if (sub_list.childElementCount > 0) {
                        sub_list.innerHTML = '';
                    }
                    renderMenu(element.items, sub_list);
                    sub_menu.style.visibility = 'visible';
                    sub_menu.style.opacity = '1';
                    sub_menu.style.transform = 'scale(1)';
                    sub_menu.style.zIndex = parent.style.zIndex + 1;
                })
            }
            li.addEventListener('click', () => {
                menu.style.visibility = 'hidden';
                menu.style.opacity = '0';
                menu.style.transform = 'scale(0)';

                sub_menu.style.visibility = 'hidden';
                sub_menu.style.opacity = '0';
                sub_menu.style.transform = 'scale(0)';
            });

            parent.appendChild(li);
        });
    }


    renderMenu(stored, list, sub_list);

    if (!trigger) {
        console.warn('No element with id "dropdown-trigger" found. Add a trigger button with that id to toggle the menu.');
        return;
    }

    // Toggle display and position the menu under the trigger
    trigger.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Trigger clicked');
        console.log('Menu before toggle:', menu.style.display);
        menu.style.visibility === 'visible' ? menu.style.visibility = 'hidden' : menu.style.visibility = 'visible';
        menu.style.opacity === '1' ? menu.style.opacity = '0' : menu.style.opacity = '1';
        menu.style.transform = menu.style.transform === 'scale(1)' ? 'scale(0)' : 'scale(1)';

        sub_list.innerHTML = '';
        sub_menu.style.visibility === 'visible' ? sub_menu.style.visibility = 'hidden' : sub_menu.style.visibility = 'visible';
        sub_menu.style.opacity = '1' ? sub_menu.style.opacity = '0' : sub_menu.style.opacity = '1';
        sub_menu.style.transform = menu.style.transform === 'scale(1)' ? 'scale(0)' : 'scale(1)';
    });



});