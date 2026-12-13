# Assignment-1-backend-BMI
BMI Calculator with Routing in Node.js

1. Student: Alnur Bakbergenov
Group: SE-2510

2. Project Objective

The main goal of this assignment was to create a simple BMI (Body Mass Index) Calculator using Node.js and Express.js.

The application allows users to enter their weight and height, calculate their BMI, and see their BMI category. The project also helped me understand how routing and HTTP requests work in Node.js.

3. Project Structure
```text
BMI-Calculator/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```
4. Implementation Steps

Step 1: Node.js Installation

First, I installed Node.js on my computer using the official website. After installation, I checked the Node.js and npm versions in PowerShell to make sure everything was working correctly.

Screenshot: <img width="1916" height="192" alt="{A103D9A2-5739-4B1D-BFCF-3F533E2677A7}" src="https://github.com/user-attachments/assets/54c98cfb-3a9e-4819-b9b1-5db6560a56c9" />


Step 2: Project Initialization

I created a new folder for my project and initialized it using the npm init -y command. This created the package.json file, which contains information about the project and its dependencies.

Screenshot:
<img width="1851" height="651" alt="{A83D7E3F-85DE-4E37-B657-9D7FF7FBE2F6}" src="https://github.com/user-attachments/assets/b82ea5e2-7451-41eb-96c8-6917c0bca909" />



Step 3: Express Installation

Next, I installed Express using the npm package manager. Express is used to create the server and handle HTTP requests.

Screenshot:<img width="1851" height="651" alt="{A83D7E3F-85DE-4E37-B657-9D7FF7FBE2F6}" src="https://github.com/user-attachments/assets/175e5165-623b-4693-878b-e24b69bea3cb" />


Step 4: Server Setup

I created the server.js file and configured the Express server to listen on port 3000. I also added middleware to process incoming form data and created a GET route to display the main page.

Screenshots: 
<img width="1920" height="889" alt="{976418C3-24BD-4A32-B903-E6BC78611A17}" src="https://github.com/user-attachments/assets/d940aeb0-f231-48e0-9abe-0e0d04bf12c4" />
<img width="1920" height="937" alt="{EB5C12A1-2767-4EC7-808E-B2C7593632B5}" src="https://github.com/user-attachments/assets/a718826f-aa75-4beb-a54f-4b398c5eeb35" />





Step 5: Creating the HTML Form

I created an HTML form with two input fields: weight (kg) and height (m). The form also contains a button that allows users to calculate their BMI.

Screenshots:
<img width="1917" height="976" alt="{A5F19B1A-BBBA-4764-BE55-716C6DC26B5B}" src="https://github.com/user-attachments/assets/3102aaac-d608-4168-87da-241235c6c9aa" />
<img width="1920" height="978" alt="{FB800953-07FD-4309-A543-0289B713B9C6}" src="https://github.com/user-attachments/assets/3c84f196-98b7-40b2-95c8-1aaaa408cc67" />


Step 6: Styling with CSS

I used CSS to improve the appearance of the application. I added a background, styled the input fields and button, and created different colors for BMI categories.

Screenshots:
<img width="1920" height="978" alt="{F3A4FB71-11C8-46FA-8BEF-C15AD98AAF3B}" src="https://github.com/user-attachments/assets/89416f62-1b6c-420d-8551-79f846a23aee" />
<img width="1920" height="973" alt="{790B8669-7022-4A1A-A1C2-D1ECF18A16AB}" src="https://github.com/user-attachments/assets/bce0fab6-9c56-4279-840b-7124f9f2cf50" />
<img width="1920" height="982" alt="{30F17187-86F3-4600-9C64-25A6F42A619F}" src="https://github.com/user-attachments/assets/67ea2e68-756b-45e3-ac3a-989ad8752342" />
<img width="1920" height="391" alt="{79C7902A-00D3-4BAD-94CD-BC7ADD22CFFF}" src="https://github.com/user-attachments/assets/674a0c4d-ba99-40df-a53c-aa7ef8ee8e2c" />
<img width="1918" height="969" alt="{4DA0A075-DF80-4851-9E14-ACBB3A2995EC}" src="https://github.com/user-attachments/assets/55cdda74-2ac1-4ff3-948a-b53c00e918fe" />


Step 7: BMI Calculation and Validation

I implemented the BMI calculation on the server using the following formula:

BMI = Weight / (Height × Height)

The server checks whether the entered values are valid positive numbers. After calculation, the application determines the BMI category:

Underweight: BMI below 18.5

Normal weight: BMI from 18.5 to below 24.9

Overweight: BMI from 24.9 to below 29.9

Obese: BMI from 29.9 and above

The result is sent back to the browser in JSON format and displayed on the page.

Screenshots:
<img width="1914" height="982" alt="{C37827DA-8D99-469C-8A34-BDDEBF2ED84C}" src="https://github.com/user-attachments/assets/477df9e2-1c19-45b2-9171-5fd3acb696b9" />
<img width="1920" height="981" alt="{02EAFA17-70B5-41DA-87D7-C9C5C443ACDC}" src="https://github.com/user-attachments/assets/a8339f69-55d9-4c3f-8ee6-84f76e6ccd66" />
<img width="1920" height="969" alt="{4A96D456-8F92-43EC-98A4-E859C8C8B0ED}" src="https://github.com/user-attachments/assets/a9e1b165-cd8d-4ab6-98f0-48b5d44242db" />
<img width="1920" height="969" alt="{26B2D36B-990D-42E1-B032-789D730775C4}" src="https://github.com/user-attachments/assets/462f9542-5c83-452f-bdde-2c1644cf690c" />
<img width="1920" height="971" alt="{C2347A2B-B511-456C-92CD-0F3A56743683}" src="https://github.com/user-attachments/assets/abc12d2e-3e2b-49c5-98a5-d020c2105562" />
<img width="1920" height="974" alt="{261632BE-FF1D-428C-A815-4CDC15B36FB1}" src="https://github.com/user-attachments/assets/e0a9ec42-17d5-45aa-b724-a951ea4936ac" />


Step 8: Testing the Application

Finally, I started the server and opened the application in my browser using http://localhost:3000.

I tested different weight and height values to check whether the BMI calculation and categories worked correctly. I also tested invalid inputs, such as zero and negative numbers.

Screenshots:
<img width="1920" height="972" alt="{D5439849-ACFD-46EB-8B03-7A4A205F6F79}" src="https://github.com/user-attachments/assets/b8cf4764-e504-421e-a75d-31e81185e763" />
<img width="1920" height="972" alt="{525C9FB6-EB4F-4309-9862-DBFE8267C5F7}" src="https://github.com/user-attachments/assets/a65ab709-75d3-4e78-8819-f3f1b7d9416a" />
<img width="1920" height="971" alt="{629F6448-300E-487E-AF6C-A945AE0EDC22}" src="https://github.com/user-attachments/assets/7cd04e52-3f50-47b4-90ed-7724efab8530" />



5. Conclusion

During this assignment, I learned how to create a basic server using Node.js and Express. I practiced working with GET and POST requests, middleware, routing, and request data.

I also learned how to connect an HTML form with a backend server and display the calculated result on a web page.

Overall, this assignment helped me understand the basic principles of server-side programming and how the frontend communicates with the backend.

