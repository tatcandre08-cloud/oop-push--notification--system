class Notification {
    #sender;
    #recipient;
    #information;
    #status = false;
    #time;
    //the exact time the message was received, in hours
    constructor(sender, recipient, information, time) {
        this.#sender = sender;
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

    set information(message) {
        this.#information = message;
    }
    send() {
        console.log(
            "notification to",

            this.#recipient,
            (this.#status = true),
        );
    }
}
class EmailNotification extends Notification {
    #email;
    constructor(email, sender, information, time) {
        super(sender, information, time, status);
        this.#email = email;
    }
    set email(email) {
        if (email.includes("@")) {
            this.email = email;
        } else {
            console.log("Invalid email");
        }
    }
    get email() {
        return this.#email;
    }
    send() {
        console.log("emailNotification to", this.#email);
    }
}
class SMSNotification extends Notification {
    #phoneNumber;
    constructor(phoneNumber, sender, information, time) {
        super(sender, information, time);
        this.#phoneNumber = phoneNumber;
    }
    set phoneNumber(number) {
        if (number.includes("+")) {
            this._phoneNumber = number;
        } else {
            console.log("Invalid  phonenumber");
        }
    }
    get phoneNumber() {
        return this.#phoneNumber;
    }
    send() {
        console.log("sms to", this.#phoneNumber);
    }
}
class PushNotification extends Notification {
    #size;
    #position;
    #themeColor;
    constructor(
        size,
        position,
        themeColor,
        sender,
        recipient,
        information,
        time,
    ) {
        super(sender, recipient, information, time);
        this.#size = size;
        this.#position = position;
        this.#themeColor = themeColor;
    }
    get themeColor() {
        return this.#themeColor;
    }
    set themeColor(color) {
        if (color === "black") {
            this.#themeColor = "black";
        } else if (color === "white") {
            this.#themeColor = "white";
        } else {
            console.log("it is not possible to set a different theme");
        }
    }
    get size() {
        return this.#size;
    }
    send() {
        console.log(this.#size, this.#position, "pushNotification");
    }
}
class NotificationManager {
    send(type) {
        if (type == "email") {
            const emailNotif = new EmailNotification();
            emailNotif.send();
        } else if (type == "sms") {
            const smsNotif = new SMSNotification();
            smsNotif.send();
        } else if (type == "push") {
            const pushNotif = new PushNotification();
            pushNotif.send();
        }
    }
}
const myPushnotification = new PushNotification(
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
    "Andrew",
    "Arina",
    "messi",
    12,
);
const mySmsNotification = new SMSNotification(
    "+49",
    "andrew",
    "valter",
    "aaaaa",
    1,
);

const myNotification = new Notification("Andrii", "Arina", "hey", 10);
myNotification.readNotification();
console.log(myNotification.status, myNotification.information);
myEmailNotification.email = "ssssss.com";
console.log(myEmailNotification);
console.log(mySmsNotification);
mySmsNotification.phoneNumber = "+32";
console.log(mySmsNotification);
mySmsNotification.send();
console.log(mySmsNotification.status);
