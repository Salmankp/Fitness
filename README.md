# Postfit

Postfit is an electron app for trainer and member communication
## Prerequisites
Install NVM: https://heynode.com/tutorial/install-nodejs-locally-nvm/ <br>

Install NodeJs: https://nodejs.org/en/download/<br>

node:v14.17.1 <br>
npm:7.19.1

## Installation

Run the command in root folder
```bash
yarn
```
After it again run the command in src folder
```bash
yarn
```
## Build for Desktop
 
 Windows Installer
```bash
yarn package:win
```
MacOS Installer
```bash
yarn package:mac
```
Linux Installer
 ```bash
yarn package:linux
```

## Usage
For running the project you have to go to the root folder and type command
```bash
yarn start
```

## Dependencies

Thera re various dependencπies/packages along with ideal version that we are using int this project; 
- typescript:^4.0.
- react:^17.0.2
- react-redux:^7.2.4
- redux-thunk:^2.3.0
- react-player:^2.9.0
- axios:^0.21.1
- @material-ui/core:^4.12.2,
- @material-ui/icons":^4.11.2,
- @material-ui/lab":^4.0.0-alpha.60,
- react-iframe:1.8.0
- electron:^11.0.1,
- electron-deeplink:^1.0.6
- react-dom:^17.0.2,
- network-speed: ^2.1.1
- @material-ui/lab:^4.0.0-alpha.60
- eslint:^7.5.0,
- husky: ^4.2.5,
## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.



# Developer Guideline

### Electron 

Electron is installed for make cross-platform desktop applications, combines the Chromium rendering engine and the Node.js runtime.

Webpack for the configuration necessary for React development. webpack is a configuration and build tool that most of the React community has adopted over alternatives like Gulp.

### Reactjs
 React js is installed for user-intefaces


### React-redux
React-redux used for state management for authenticated and guest users.


### Husky
 Huskey used for improve pre-commits and run ESLint.
 ESLint is a tool for identifying and reporting on patterns found in ECMAScript/JavaScript code, with the goal of making code more consistent and avoiding bugs.

### Typescript
TypeScript installed and used for syntax types for both client-side and server-side execution. Default TypeScript Checker can be used,[6] or the Babel compiler can be invoked to convert TypeScript to JavaScript.

## License
[PostFit](https://postfit.co/)
