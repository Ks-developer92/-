const app = document.querySelector("#app");

const links = [
    { name: "Все курсы", href: "my-course.html" },
    { name: "Мое обучение", href: "my-teach.html" },
    { name: "Личный кабинет", href: "my-cabinet.html" }
];


const rightIcons = [
    { img: "./img/Ellipse 2.png" },
    { img: "./img/Ellipse 2.png" },
    { img: "./img/Ellipse 2.png" },
    { img: "./img/Ellipse 2.png" }
];

const header = document.createElement("header");
header.classList.add("header");


const leftBlock = document.createElement("div");
leftBlock.classList.add("left");

const logo = document.createElement("img");
logo.src = "./img/logo.png";
logo.alt = "Logo";

const menu = document.createElement("nav");
menu.classList.add("menu");

links.forEach(link => {
    const a = document.createElement("a");
    a.textContent = link.name;
    a.href = link.href;
    menu.append(a);
});

leftBlock.append(logo, menu);


const rightBlock = document.createElement("div");
rightBlock.classList.add("right");

rightIcons.forEach((iconData, index) => {
    const img = document.createElement("img");
    

    img.src = iconData.img; 
    img.alt = `icon-${index + 1}`; 
    img.classList.add("header-icon");
    
    rightBlock.append(img);
});


header.append(leftBlock, rightBlock);
app.append(header);


const myCoursesData = [
    { id: 1, img: "https://wepro3.uz/public/courses/graphic-designer/card.png" },
    { id: 2, img: "./img/course2.png" },
    { id: 3, img: "./img/course3.png" }
];

const newCoursesData = [
    { id: 4, img: "./img/course4.png" },
    { id: 5, img: "./img/course5.png" },
    { id: 6, img: "./img/course6.png" }
];

const main = document.createElement("main");
main.classList.add("container");


const banner = document.createElement("section");
banner.classList.add("banner");

const title = document.createElement("h1");
title.textContent = "Самое время учиться!";

const btnBlock = document.createElement("div");
btnBlock.classList.add("banner-buttons");

const btnStart = document.createElement("button");
btnStart.textContent = "Начать";
btnStart.classList.add("btn", "btn-blue");

const btnSettings = document.createElement("button");
btnSettings.textContent = "Перейти к настройкам";
btnSettings.classList.add("btn", "btn-outline");

btnBlock.append(btnStart, btnSettings);
banner.append(title, btnBlock);
main.append(banner);



function createCourseSection(sectionTitle, coursesArray) {
    const section = document.createElement("section");
    section.classList.add("courses-section");

    const h2 = document.createElement("h2");
    h2.textContent = sectionTitle;
    section.append(h2);

    const grid = document.createElement("div");
    grid.classList.add("courses-grid");

    coursesArray.forEach(course => {
        const card = document.createElement("div");
        card.classList.add("course-card");
        
      
        const placeholder = document.createElement("div");
        placeholder.classList.add("card-placeholder");
        
        card.append(placeholder);
        grid.append(card);
    });

    section.append(grid);
    return section;
}


const myCoursesSection = createCourseSection("Ваши курсы", myCoursesData);
main.append(myCoursesSection);


const newCoursesSection = createCourseSection("Новые курсы", newCoursesData);
main.append(newCoursesSection);

app.append(main);