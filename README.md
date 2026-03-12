# UPI Demo App (React Native)

A simple **React Native demo application** that allows users to initiate
UPI payments using popular UPI apps such as **PhonePe, Google Pay,
Paytm, and BHIM**.

The app integrates with a backend API to generate a **UPI Payment URL**
and then opens the selected UPI application for payment.

------------------------------------------------------------------------

## 🚀 Features

-   Select preferred **UPI app**
-   Enter payment **amount**
-   Generate **unique Order ID**
-   Call payment API
-   Launch UPI payment via **deep linking**
-   Supports:
    -   PhonePe
    -   Google Pay
    -   Paytm
    -   BHIM

------------------------------------------------------------------------

<img width="1080" height="2220" alt="Screenshot_1773327935" src="https://github.com/user-attachments/assets/e4c132ce-6707-4d1b-bd01-7e7886e0416e" />
<img width="1080" height="2220" alt="Screenshot_1773328005" src="https://github.com/user-attachments/assets/578e6d83-ecc4-4fd2-8cc2-507e9d6a8187" />
<img width="1080" height="2220" alt="Screenshot_1773328021" src="https://github.com/user-attachments/assets/df72dd2e-b8b2-43af-8695-2a28328d4d44" />

------------------------------------------------------------------------

## 🛠 Tech Stack

-   React Native
-   JavaScript
-   Android (Gradle)
-   UPI Deep Linking
-   REST API Integration

------------------------------------------------------------------------

## 📂 Project Structure

UPIDemoApp │ ├── android\
├── ios\
├── src\
│ ├── assets\
│ │ └── upi icons\
│ ├── screens\
│ │ └── PaymentScreen.js\
│ └── components\
│ ├── App.js\
└── package.json

------------------------------------------------------------------------

## ⚙️ Installation

Clone the repository:

git clone https://github.com/niteshparihariOS/react-native-deep-link-demo

Navigate to project:

cd UPIDemoApp

Install dependencies:

npm install

Run Metro:

npx react-native start

Run Android app:

npx react-native run-android

------------------------------------------------------------------------

## 📦 Build APK

cd android\
./gradlew assembleRelease

APK location:

android/app/build/outputs/apk/release/app-release.apk

------------------------------------------------------------------------

## 🔗 UPI Flow

1.  User selects a UPI app
2.  User enters amount
3.  App sends request to payment API
4.  API returns `PaymentURL`
5.  App opens UPI deep link
6.  Selected UPI app opens
7.  User completes payment

------------------------------------------------------------------------

## ⚠️ Important Notes

-   Device must have **UPI apps installed**
-   UPI account must be **active**
-   Internet connection required

------------------------------------------------------------------------

## 👨‍💻 Author

Nitesh Parihar\
iOS / React Native Developer

GitHub: https://github.com/niteshparihariOS
