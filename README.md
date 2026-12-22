# oop-push--notification--system

A practical exercise on inheritance and encapsulation.
An application notification system that supports sending messages via email, SMS, and push notifications. The system is built using object-oriented programming (OOP) principles and is designed to allow for the easy addition of new notification types.

A base class, `Notification`, has been created, along with its subclasses: `EmailNotification`, `SMSNotification`, and `PushNotification`.
Each of these implements a `send()` method.
The system also provides a way to retrieve information regarding the delivery status.
A class for managing notifications has been implemented; each subclass overrides the `send()` method and utilizes its own specific fields to handle the message-sending process.
