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

const myNotification = new Notification("Andrew", "Arina", "hey", 10);
myNotification.status = false;
console.log(myNotification.status, myNotification.information);
myEmailNotification.email = "ssssss.com";
console.log(myEmailNotification);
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
