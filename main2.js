// class Platform {
// 	#students;
// 	#teachers;
// 	#curs;
// 	constructor() {
// 		this.#students = [];
// 		this.#teachers = [];
// 		this.#curs = [];
// 	}
// 	addUserPlatform(userPlatform, type) {
// 		if (type == "student") {
// 			this.#students.push(userPlatform);
// 		} else if (type == "teacher") {
// 			this.#teachers.push(userPlatform);
// 		}
// 	}
// 	addCurs(teacher, nameCurs) {
// 		const curs = new Curs(teacher, nameCurs);
// 		this.#curs.push(curs);
// 	}
// 	showCurses() {
// 		for (const curs of this.#curs) {
// 			console.log(this.#curs);
// 		}
// 	}

// 	/*
//     находим по имени объект класса курс  +
//         1 - Получить доступ к каждому курсу +
//         2 - Сравнить имя курсакаждого объекта с искомым +
//         3 - сохраняем в отдельных объект +
//     Нходим по имени объект класса студент  +
//     При условии что студент имеет возможность вступить на курс  +-
//     У курса вызываем метод addStudent передаем в него объект студента  +
//     У студента увеличиваем количество курсов его -

//     */

// 	insertIntoCurs(nameCurs, nameStudent) {
// 		let findCurs;
// 		let findStudent;
// 		for (const curs of this.#curs) {
// 			if (curs.name == nameCurs) {
// 				findCurs = curs;
// 			}
// 		}

// 		console.log(findCurs);

// 		for (const student of this.#students) {
// 			if (student.name == nameStudent) {
// 				findStudent = student;
// 			}
// 		}

// 		console.log(findStudent);

// 		if (findStudent.CountCurs < findStudent.MaxCount) {
// 			findCurs.AddStudent(findStudent);
// 		}
// 		findStudent.UpCountCurs();

// 		console.log(findStudent.CountCurs);
// 	}
// }

// class UserPlatform {
// 	#id;
// 	#name;
// 	#email;
// 	#isActive;
// 	constructor(id, name, email) {
// 		this.#isActive = true;
// 		this.#id = id;
// 		this.#name = name;
// 		this.#email = email;
// 	}

// 	get name() {
// 		return this.#name;
// 	}
// 	set isActive(newState) {
// 		this.#isActive = newState;
// 	}
// 	get isActive() {
// 		return this.#isActive;
// 	}
// 	show() {
// 		console.log(this.#id, this.#name, this.#email, this.#isActive);
// 	}
// }

// class Student extends UserPlatform {
// 	#maxCurs;
// 	#countCurs;
// 	constructor(id, name, email) {
// 		super(id, name, email);
// 		this.#countCurs = 0;
// 		this.#maxCurs = 3;
// 	}
// 	get CountCurs() {
// 		return this.#countCurs;
// 	}
// 	UpCountCurs() {
// 		this.#countCurs++;
// 	}
// 	get MaxCount() {
// 		return this.#maxCurs;
// 	}
// }
// class Teacher extends UserPlatform {
// 	#Carierrate;
// 	constructor(id, name, email, Carrierrate) {
// 		super(id, name, email);
// 		this.#Carierrate = Carrierrate;
// 	}
// }
// class Curs {
// 	#teacher;
// 	#name;
// 	#students;
// 	constructor(Teacher, name) {
// 		this.#teacher = Teacher;
// 		this.#name = name;
// 		this.#students = [];
// 	}
// 	get name() {
// 		return this.#name;
// 	}
// 	show() {
// 		console.log(this.#name, this.#teacher.name);
// 	}
// 	AddStudent(student) {
// 		this.#students.push(student);
// 	}
// }
// const platform = new Platform();
// const pasha = new Student(5, "pasha", "p.gmail.com");
// pasha.isActive = false;

// const sasha = new Student(5, "sasha", "p.gmail.com");
// const dasha = new Student(5, "dasha", "p.gmail.com");
// const david = new Teacher(2, "david", "david.gmail.com", "3 years");
// platform.addUserPlatform(pasha, "student");
// platform.addUserPlatform(dasha, "student");
// platform.addUserPlatform(sasha, "student");
// platform.addUserPlatform(david, "teacher");
// platform.addCurs(david, "English");
// platform.showCurses();

// platform.insertIntoCurs("English", "pasha");

// console.log(platform);
// console.log(pasha.isActive);

/*
    class Platform
        fields:
            - #students: arr (class Student) (при созднии [])
            - #teachers: arr (class Teacher) (при созднии [])
            - #curses: arr (class Curs) (при созднии [])

        methods:
            - addUserPlatform(userPlatform: student | teacher, type: string (student | teacher))
                метод принимает объект студента или учители или админа
                метод принимает строку студент или учитель или админ
                Поведение
                Исходя из переданнй строки добавляем объект в соответствующий массив из полей класса
            - addCurs(teacher: Teacher, nameCurs: string)
                метод принимает объект класса учитель
                метод принимает string как название курса
                Прведение
                Внутри метода мы создаем объект класса Курс 
                Передаем в его конструктор объект учителя и название курса
                После чего объект курса добавляем в курсы платформы 
            - showCurses()
                Поведение
                Перебирает каждый курс и ыводит в консоль его инфо
            - insertIntoCurs(nameCurs: string, nameStudent:string)
                nameCurs - Название курса на который запмсываемся
                nameStudent - Имя студента который записывается на курс
                Поведение
                Находим по имени объект класса курс 
                Нходим по имени объект класса студент 
                При условии что студент имеет возможность вступить на курс (если его количество курсов меньше максимального)
                    У курса вызываем метод addStudent передаем в него объект студента 
                    У студента увеличиваем количество курсов его

            
    class Curs
        fields:
            - #teacher: Teacher (class Teacher)
            - #name: string
            - #students: arr (class Student) (при созднии [])

        methods:
            - show()
            Поведение 
            Вывести в консоль название курса и преподавателя
            - addStudent(student: Student)
            принимает объект класса студент
            Поведение
            Добавляет объект в массив студентов

    class UserPlatform    
        fields:
            #id: number
            #name: string
            #email: string
            #isActive: bool (при создании true)

        property:
            set isActive(newState:  bool)
                Поведение
                получаем новое значение и присваиваем его в isActive
            get isActive()
                Поведение
                Возвращает состоияние isActive - показывает имеем ли мы доступ к платфомре
        

        methods:
            - show()
                Поведение
                Выводит в консоль всю информацию про человека из платформы
   
    
    class Students extends UserPlatform
        fields:
            - #maxCurs: number (при создании равен 3)
            - #countCurs: number (при создании равен 0)

        propery:
            get countCurs()

        methods:
            upCurs()
            Поведение
            Увеличить количество курсов на 1

    class Teacher extends UserPlatform
        fields:
            - #carrierRate: number (годы карьеры)
*/

// setter, getter

// class Camera {
//     // field
//     #is_active
//     #mb // private
//     #stable
//     constructor(mb,stable) {
//         // const this = {is_active:undefined, mb: unfined, stable:undefined} !!!
//         this.#is_active = false;
//         this.#mb = mb;
//         this.#stable = stable;
//         //return this !!!
//     }

//     set mb(newMb) {
//         if (newMb >= 12 && newMb <= 200) {
//             this.#mb = newMb
//         }
//     }

//     get stable() {
//         return this.#stable
//     }

//     on_active() {
//         this.#is_active = true
//         // stream_video()
//         // face_controll()
//     }

//     off_active() {
//         this.#is_active = false
//         // off_stream_video()
//         // off_face_controll()
//     }
// }

// const cameraIphoneX = new Camera(200,true); // Camera.constructor() !!!
// const cameraNokia720 = new Camera(100,false)

// cameraIphoneX.mb = 120;

// cameraIphoneX.on_active();
// cameraIphoneX.off_active();

// console.log(cameraIphoneX);
// console.log(cameraNokia720);
// console.log(cameraIphoneX.stable)

// дз
// 1
// class UserProfile {
// 	#name;
// 	#email;
// 	#age;
// 	#IsActive;
// 	constructor(name, email, age, IsActive) {
// 		this.#name = name;
// 		this.#email = email;
// 		this.#age = age;
// 		this.#IsActive = IsActive;
// 	}
// 	set name(newName) {
// 		this.#name = newName;
// 	}
// 	set age(newAge) {
// 		if (newAge > 0 && newAge <= 150) {
// 			this.#age = newAge;
// 		}
// 	}
// 	set email(newEmail) {
// 		if (newEmail !== "") {
// 			this.#email = newEmail;
// 		}
// 	}
// 	on_active() {
// 		this.#IsActive = true;
// 	}
// 	off_active() {
// 		this.#IsActive = false;
// 	}
// 	get age() {
// 		return this.#age;
// 	}
// 	get name() {
// 		return this.#name;
// 	}
// 	get email() {
// 		return this.#email;
// 	}
// 	info() {
// 		console.log(this.#IsActive, this.#age, this.#email, this.#name);
// 	}
// }

// const stepan = new UserProfile("Stepan", "ann@gmail.com", 12, false);
// stepan.age = -180;
// //stepan.email = "";
// stepan.on_active();
// stepan.info();

// // 3
// class Theater {
// 	constructor(show) {
// 		this.shows = [];
// 		this.shows.push(show);
// 	}
// 	shows() {
// 		return this.shows;
// 	}
// }
// const shewchenkovskiy = new Theater("Natalka Poltavka");
// console.log(shewchenkovskiy.shows);
// class Circus extends Theater {
// 	shows() {
// 		return this.shows;
// 	}
// }
// const lvivskiy = new Circus("Kloun");
// console.log(lvivskiy.shows);

// 3

/*

    1 - У тебя нет инкапсуляции ВООБЩЕ
    2 - Неправильное наследование 
    3 - Неправильное обращения к родительскому классу
    4 - Неправильная работу с this
    5 - Неправильная работа с парааметрами и аргументами
    6 - неправильно построенная логика ООП


    1 - текст
    2 - количество бонусов
    3 - процент менеджеру
// // */

// class Company {
// 	#workers;
// 	#tasks;
// 	#managers;
// 	constructor() {
// 		this.#workers = [];
// 		this.#tasks = [];
// 		this.#managers = [];
// 	}
// 	addWorker(worker) {
// 		this.#workers.push(worker);
// 	}
// 	addTask(task) {
// 		this.#tasks.push(task);
// 	}
// 	addManager(manager) {
// 		this.#managers.push(manager);
// 	}
// 	taskToWorker(nameManager, nameWorker, nameTask) {
// 		const manager = this.#managers.find(
// 			(manage) => manage.name == nameManager,
// 		);
// 		const worker = this.#workers.find(
// 			(worker) => worker.name == nameWorker,
// 		);
// 		const taskIndex = this.#tasks.findIndex(
// 			(task) => task.text == nameTask,
// 		);

// 		const task = this.#tasks[taskIndex];
// 		worker.addTask(task);
// 		task.manager = manager;
// 		this.#tasks.splice(taskIndex, 1);
// 	}
// }

// class BaseWorker {
// 	#name;
// 	#sername;
// 	#stack;

// 	constructor(name, sername, stack) {
// 		this.#name = name;
// 		this.#sername = sername;
// 		this.#stack = stack;
// 	}

// 	get name() {
// 		return this.#name;
// 	}

// 	upStack(stack) {
// 		this.#stack += stack;
// 	}
// }

// class Worker extends BaseWorker {
// 	#tasks;
// 	constructor(name, sername, stack) {
// 		super(name, sername, stack);
// 		this.#tasks = [];
// 	}

// 	addTask(task) {
// 		this.#tasks.push(task);
// 	}

// 	endTask(nameTask) {
// 		const taskIndex = this.#tasks.findIndex(
// 			(task) => task.text == nameTask,
// 		);
// 		const task = this.#tasks[taskIndex];
// 		this.upStack(task.bonus);
// 		task.manager.addProcentByTask(task.bonus, task.prozentmanagers);
// 		this.#tasks.splice(taskIndex, 1);
// 	}
// }

// class Manager extends BaseWorker {
// 	constructor(name, sername, stack) {
// 		super(name, sername, stack);
// 	}

// 	addProcentByTask(bonus, prozent) {
// 		this.upStack((bonus * prozent) / 100);
// 	}
// }

// class Task {
// 	#text;
// 	#bonus;
// 	#prozentmanagers;
// 	#manager;
// 	constructor(text, bonus, prozentmanagers) {
// 		this.#text = text;
// 		this.#bonus = bonus;
// 		this.#prozentmanagers = prozentmanagers;
// 		this.#manager = null;
// 	}

// 	set manager(man) {
// 		this.#manager = man;
// 	}

// 	get manager() {
// 		return this.#manager;
// 	}

// 	get bonus() {
// 		return this.#bonus;
// 	}

// 	get prozentmanagers() {
// 		return this.#prozentmanagers;
// 	}

// 	get text() {
// 		return this.#text;
// 	}
// }

// const stas = new Worker("stas", "kolushkin", 2000);
// const task = new Task("помыть пол", 300, 10);
// const georg = new Manager("georg", "ivanov", 25000);

// const company = new Company();

// company.addManager(georg);
// company.addWorker(stas);
// company.addTask(task);

// company.taskToWorker("georg", "stas", "помыть пол");
// stas.endTask("помыть пол");
// console.log(company);

/*
Задача1 
Реализуйте систему библиотеки.
Есть класс Book (название, автор, доступна ли книга).
Есть класс User (имя, список взятых книг).
Есть класс Library (список книг, список пользователей).
Пользователь может брать книгу и возвращать книгу.
Библиотека может:
добавлять книги
регистрировать пользователей
показывать список доступных книг 📚










// // */
// class Book {
// 	#name;
// 	#autor;
// 	#status;
// 	constructor(name, autor) {
// 		this.#name = name;
// 		this.#autor = autor;
// 		this.#status = true;
// 	}
// 	set status(status) {
// 		this.#status = status;
// 	}
// 	get name() {
// 		return this.#name;
// 	}
// }
// const tarasBulba = new Book("tarasBulba", "gogol");
// console.log(tarasBulba);
// class User {
// 	#name;
// 	#takedBooks;
// 	constructor(name) {
// 		this.#name = name;
// 		this.#takedBooks = [];
// 	}
// 	takeBook(book) {
// 		this.#takedBooks.push(book);
// 	}
// 	returnBook(name) {
// 		let findesbook = this.#takedBooks.find((book) => book.name === name);
// 		const indexOfBook = this.#takedBooks.findIndex(findesbook);
// 		this.#takedBooks.splice(indexOfBook, 1);
// 	}
// }
// class Library {
// 	#users;
// 	#books;

// 	constructor() {
// 		this.#users = [];
// 		this.#books = [];
// 	}
// 	addBook(book) {
// 		this.#books.push(book);
// 	}
// 	addUser(user) {
// 		this.#users.push(user);
// 	}
// 	giveBook(book, user, name) {
// 		this.#books.find((book) => book.name === name);
// 		const indexOfBook = this.#books.findIndex(book);
// 		this.#books.splice(indexOfBook, 1);
// 		user.takeBook(findesbook);
// 		book.status(false);
// 	}
// 	getBooks() {
// 		return this.#books;
// 	}
// }

/*
Система управления ролями пользователей

Разработай систему для управления пользователями в приложении.

Требования:

Есть базовая сущность User с общими данными пользователя.

Пользователь должен иметь скрытые внутренние данные (использовать инкапсуляцию).

Реализовать наследование для разных типов пользователей:

Admin

Moderator

Guest



Функциональность:

У каждого типа пользователя должен быть набор прав доступа.

Администратор может управлять другими пользователями.

Модератор может ограничивать действия пользователей.

Гость имеет минимальные права.


Дополнительно:

Реализовать возможность проверки прав доступа к действиям.

Запретить прямое изменение критических данных пользователя извне.

Логику прав не дублировать между классами.


Требуется:

Использовать ООП (инкапсуляция, наследование, полиморфизм).
*/

/*
    ПРОТЕСТИРОВАТЬ РАБОТУ ВСЕГО КОДА
    ЕСЛИ НАЙДУ НЕ РАБОЧИЙ КОД - БУДУ ОЧЕНЬ ЗЛОЙ

    1 - Нарушение правил инкапсуляции 
    2 - отсутствует getPermissions в PermisionsManager
    3 - Реализовать самому метод hasPermission
    4 - Отсутствует валидация емаил
    5 - Донастроить полиморфизм
    6 - Применить блок тестирования и проверить, что все ответы совпадают. 
        Протестировать все проме мута
*/

// class PermissionManager {
//     #permissions = {
//         admin: [
//             "create_content",
//             "read_content",
//             "remove_content",
//             "warn_user",
//             "mute_user",
//             "block_user",
//             "delete_user",
//             "change_role",
//         ],
//         moderator: [
//             "create_content",
//             "read_content",
//             "remove_content",
//             "warn_user",
//             "mute_user",
//         ],
//         guest: ["read_content"],
//     };
//     getPermissions(role) {
//         return this.#permissions[role];
//     }
//     hasPermission(role, action) {
//         if (this.getPermissions(role).includes(action)) {
//             return true;
//         }
//         return false;
//     }
// }

// class User {
//     #password;
//     #email;
//     id;
//     username;
//     role;
//     isBlocked;

//     constructor(password, email, id, username, role, isBlocked = false) {
//         this.#password = password;
//         this.#email = email;
//         this.id = id;
//         this.username = username;
//         this.role = role;
//         this.isBlocked = isBlocked;
//     }
//     changeEmail(newEmail) {
//         if (newEmail.includes(".com")) {
//             this.#email = newEmail;
//         }
//     }
//     changePassword(old, novel) {
//         if (this.#password == old) {
//             this.#password = novel;
//         }
//     }
//     getEmail() {
//         return this.#email;
//     }
//     can(action) {
//         const permissions = new PermissionManager();
//         return permissions.hasPermission(this.role, action);
//     }
//     getInfo() {
//         return [this.id, this.username, this.#email, this.role, this.isBlocked];
//     }
// }
// class Admin extends User {
//     #managedUsers;

//     constructor(password, email, id, username, role, isBlocked) {
//         super(password, email, id, username, role, isBlocked);
//         this.#managedUsers = [];
//     }
//     addUser(user) {
//         this.#managedUsers.push(user);
//     }
//     blockUser(user) {
//         user.isBlocked = true;
//     }
//     unblockUser(user) {
//         user.isBlocked = false;
//     }
//     deleteUser(user) {
//         const index = this.#managedUsers.indexOf(user);
//         this.#managedUsers.splice(index, 1);
//     }
//     changeUserRole(user, newRole) {
//         user.role = newRole;
//     }
//     listUsers() {
//         return this.#managedUsers;
//     }
//     getInfo() {
//         return this.#managedUsers;
//     }
// }

// class Moderator extends User {
//     #warnings = [];
//     constructor(password, email, id, username, role, isBlocked) {
//         super(password, email, id, username, role, isBlocked);
//     }
//     warnUser(user, message) {
//         this.#warnings.push({ userId: user.id, message });
//     }
//     removeContent(user, contentId) {
//         if (user.can("remove_content")) {
//             console.log(`Content ${contentId} removed`);
//         }
//     }
//     getWarnings() {
//         return this.#warnings;
//     }
// }
// class Guest extends User {
//     constructor(password, email, id, username, role, isBlocked) {
//         super(password, email, id, username, role, isBlocked);
//     }
//     getInfo() {
//         return [this.username, this.role];
//     }
// }
// const admin = new Admin("pass123", "alice@gmail.com", 1, "alice", "admin");
// const moderator = new Moderator(
//     "qwerty",
//     "bob@gmail.com",
//     2,
//     "bob",
//     "moderator",
// );
// const guest = new Guest("000", "charlie@gmail.com", 3, "charlie", "guest");

// //Блок 1 —  Полиморфизм getInfo()

// console.log(admin.getInfo());
// console.log(moderator.getInfo());
// console.log(guest.getInfo());

// // Блок 2 — Инкапсуляция (приватные поля недоступны)

// console.log(admin.#password); // после проверки оставить закомментированным
// console.log(admin["#password"]);
// console.log(admin.password);

// // Блок 3 — Смена email через метод (валидация)

// admin.changeEmail("new-alice@mail.com");
// console.log(admin.getEmail());

// // admin.changeEmail("невалидный-email");

// // Блок 4 — Смена пароля

// admin.changePassword("pass123", "newpass456");
// console.log("Пароль успешно изменён");

// admin.changePassword("wrongpass", "anything");

// // Блок 5 — Проверка прав can()

// // console.log(admin.can("block_user"));
// // console.log(admin.can("delete_user"));
// // console.log(moderator.can("block_user"));
// // console.log(moderator.can("warn_user"));
// // console.log(guest.can("create_content"));
// // console.log(guest.can("read_content"));

// // Блок 6 — Admin блокирует и разблокирует пользователя

// // admin.blockUser(guest);
// // console.log(guest.isBlocked);

// // admin.unblockUser(guest);
// // console.log(guest.isBlocked);

// // Блок 7 — Moderator пытается заблокировать (нет права)

// // try {
// //     moderator.blockUser(guest);
// // } catch (e) {
// //     console.log(e.message);
// // }

// // Блок 8 — Admin меняет роль пользователя

// // console.log(guest.role);
// // admin.changeUserRole(guest, "moderator");
// // console.log(guest.role);
// // console.log(guest.can("warn_user"));

// // Блок 9 — Guest пытается удалить пользователя

// // try {
// //     guest.deleteUser(moderator);
// // } catch (e) {
// //     console.log(e.message);
// // }

// // // или если метода нет вообще:
// // console.log(typeof guest.deleteUser);

// // // Блок 10 — Moderator выдаёт предупреждение

// // moderator.warnUser(guest);
// // moderator.warnUser(guest);
// // console.log(moderator.getWarnings(guest.id));

// // // Блок 12 — Admin удаляет пользователя

// // admin.addUser(guest);
// // admin.addUser(moderator);
// // console.log(admin.listUsers().length);

// // admin.deleteUser(guest);
// // console.log(admin.listUsers().length);

// // // Блок 13 — Действие с заблокированным пользователем

// // admin.blockUser(moderator);

// // try {
// //     moderator.warnUser(guest);
// // } catch (e) {
// //     console.log(e.message);
// // }

// /* # План

// ### Class Account — родительский класс

// **Поле:**

// * `money` — переменная, в которой хранится определённая сумма денег.
// * `isActive` — булевый тип данных, показывает, активен счёт или нет. по умолчанию true
//
// **Методы:**

// * `getMoney()` — получение текущей суммы денег.
// ### Class DebitAccount — наследуется от Class Account

// **Дополнительные методы:**
// * `AddMoney(myMoney)` —  процесс перевода определённой суммы денег с учётом установленного лимита. Если лимит достигнут, нельзя класть деньги.

// * `withdrawMoney()` — снятие денег со счёта.

// ### Class CreditAccount — наследуется от Class Account

// **Методы:**

// * `closeAccount()` — закрыть счёт и вывести все деньги со счёта.
// * `openAccount()` — открыть счёт и внести первоначальную сумму.
// * `muteAccount()` — заблокировать карту.

// // */
// class Account {
//     #money;
//     #isActive;

//     constructor(money, isActive) {
//         this.#money = money;
//         this.#isActive = isActive;
//     }
//     getMoney() {
//         return this.#money;
//     }

//     getStatus() {
//         return this.#isActive;
//     }
//     setMoney(value) {
//         this.#money = value;
//     }
//     setStatus(value) {
//         this.#isActive = value;
//     }
// }

// // console.log(myBankAccount.getMoney(), myBankAccount.getStatus());

// class DebitAccount extends Account {
//     constructor(money, isActive) {
//         super(money, isActive);
//     }

//     addMoney(myAddMoney) {
//         //this.getMoney()
//         if (myAddMoney <= 1000 && this.getStatus() == true) {
//             this.setMoney(myAddMoney + this.getMoney());
//         }
//     }
//     withdrawMoney(myDrawMoney) {
//         if (myDrawMoney <= 100 && this.getStatus() == true) {
//             this.setMoney(this.getMoney() - myDrawMoney);
//         }
//     }
// }

// class CreditAccount extends Account {
//     constructor(money, isActive) {
//         super(money, isActive);
//     }
//     closeAccount() {
//         this.setMoney(0);
//         this.setStatus(false);
//     }
//     muteAccount() {
//         this.setStatus(false);
//     }
//     openAccount(myMoney) {
//         if (myMoney > 100) {
//             this.setMoney(myMoney);
//             this.setStatus(true);
//         }
//     }
// }
// const myBankAccount = new Account(100, false);
// const mycreditAccount = new CreditAccount(166, true);
// const myDebitAccount = new DebitAccount(144, true);
// console.log(mycreditAccount.getMoney());
// mycreditAccount.closeAccount();
// console.log(mycreditAccount.getMoney(), mycreditAccount.getStatus());
// mycreditAccount.openAccount(200);
// console.log(mycreditAccount.getMoney(), mycreditAccount.getStatus());
// myDebitAccount.addMoney(900);
// console.log(myDebitAccount.getMoney());

/*
План  class Notification  родитель 
fields  #destination адресат кто получает СМС  information содержание СМС тип данных массив
 #recipient  получатель тип данных string 
#status = true (по умолчанию)
time  время отправки  тип данных  number. 
Методы :
get information (){
return this information 
} Геттер получаем содержимое уведомления  

get Status (){return this status}

Class EmailNotification extends class Notification 
fields #emailadress переменная тип данных  string эмайл адрес куда приходят сообщения 
# id переменная тип данных number 
# symbol  переменная уникальный значок @
methods:  set (format)
Проверка на то что формат письма  подходит под почту 
Class SmsNotification extends class Notification 
# telephonenumber  номер телефона для получения и отправки смс. Переменная тип данных  string
# methods 
set new_number( number){if number.includes +){

new.number=number 
} 
get number (){return number}
class Pushnotification extends class Notification 
fields:
# size number 
#position string 
#Teme_color string 
Class ControlNotifications extends Notification 
methods 
send notification  (notification) { information. push ( notification)} то есть отдаю уведомление адресату пересылка уведомления адресату 
Delete notification получаю доступ к каждому уведомлению и удаляю необходимое сообщение по индексу 
Сreate notification  нахожу необходимое сообщение по индексу и редактирую его

*/
class Notification {
    #destination;
    #recipient;
    #information;
    #status = false;
    #time;

    constructor(destination, recipient, information, time) {
        this.#destination = destination;
        this.#recipient = recipient;
        this.#information = information;
        this.#time = time;
    }
    get information() {
        return this.#information;
    }
    get status() {
        return this.#status;
    }
    readNotification() {
        this.#status = true;
    }
    // !!!

    set information(message) {
        this.#information = message;
    }
    send(recipient, destination, information) {
        from: recipient;
        to: destination;
        text: information;
    }
}
class EmailNotification extends Notification {
    #email;
    constructor(email, destination, recipient, information, time) {
        super(destination, recipient, information, time);
        this.#email = email;
    }
    set email(email) {
        if (email.includes(".com")) {
            this.#email = email;
        }
    }
    get email() {
        return this.#email;
    }
}
class SmsNotification extends Notification {
    #telefonnumber;
    constructor(telefonnumber, destination, recipient, information, time) {
        super(destination, recipient, information, time);
        this.#telefonnumber = telefonnumber;
    }
    set telefonnumber(number) {
        if (number.includes("+")) {
            this.#telefonnumber = number;
        }
    }
    get telefonnumber() {
        return this.#telefonnumber;
    }
}
class Pushnotification extends Notification {
    #size;
    #position;
    #themeColor;
    constructor(
        size,
        position,
        themeColor,
        destination,
        recipient,
        information,
        time,
    ) {
        super(destination, recipient, information, time);
        this.#size = size;
        this.#position = position;
        this.#themeColor = themeColor;
    }
    get themeColor() {
        return this.#themeColor;
    }
    set themeColor(night) {
        if (night) {
            this.#themeColor = "black";
        } else {
            this.#themeColor = "white";
        }
    }
    get size() {
        return this.#size;
    }
}
class ControlNotifications {
    send(type) {
        if (type == "email") {
            const emailNotif = new EmailNotification();
            emailNotif.send();
        } else if (type == "sms") {
            const smsNotif = new SmsNotification();
            smsNotif.send();
        } else if (type == "push") {
            const pushNotif = new Pushnotification();
            pushNotif.send();
        }
    }
}

// const myNotification = new Notification("Andrew", "Arina", "hey", 10);
// myNotification.status = false;
// console.log(myNotification.status, myNotification.information);
// myEmailNotification.email = "ssssss.com";
// console.log(myEmailNotification);
console.log(mySmsNotification);
mySmsNotification.telefonnumber = "+32";
console.log(mySmsNotification);
const myPushnotification = new Pushnotification(
    12,
    "absolute",
    "Black",
    "A",
    "R",
    "ssss",
    23,
);
const myEmailNotification = new EmailNotification(
    "aa.com",
    2,
    "@",
    "Andrew",
    "Arina",
    "messi",
    12,
);
const mySmsNotification = new SmsNotification(
    "+49",
    "andrew",
    "valter",
    "aaaaa",
    1,
);
