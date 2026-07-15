## 🖥️ How to Use the API Terminal

The interactive terminal allows you to test and send HTTP requests to the book database in real-time. Follow the instructions below to perform CRUD (Create, Read, Update, Delete) operations.

### Quick Start Guide
1. **Select an HTTP Method** from the dropdown menu at the top.
2. **Fill in the inputs** (e.g., Book Title, Author, or Book ID) in the provided text boxes.
3. Click the **EXECUTE_REQUEST** button to send the request.

---

### 📂 Supported HTTP Requests

* **POST (Add a Book):** Requires you to enter a **Title** and **Author**. Once executed, this adds the book to the database, and it will instantly show up in the **Live Table Preview** at the bottom.
* **PUT (Update a Book):** Requires a **Book ID**, **Title**, and **Author**. This updates an existing book in the database. You can find the required **Book ID** listed on the left side of the title in the live table.
* **DELETE (Remove a Book):** Only requires a **Book ID**. Once executed, this permanently deletes the book from the database. *Note: This action is permanent and cannot be undone.*

---

### 📊 Understanding the Interface

* **Status & Network Codes (Top-Left):** Displays the HTTP response status code (e.g., `200 OK`, `201 Created`, or `404 Not Found`), signifying whether your request succeeded or failed.
* **Response Log (Right Side):** Shows the raw JSON response returned by the database after execution.
* **Live Table Preview (Bottom):** A real-time view of all the books currently stored in the database.

> ⚠️ **Note:** Always double-check the **Book ID** in the Live Table Preview before running `PUT` or `DELETE` requests to ensure you are modifying the correct record.

---

## ⚙️ How to Run Locally

To run this project on your machine, make sure you have [Node.js](https://nodejs.org/) installed, then follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Cal800/BackEnd-API-book-system-.git](https://github.com/Cal800/BackEnd-API-book-system-.git)
   cd BackEnd-API-book-system-

2. **Install dependencies**
   npm install

3. **Start the server**
   node server.js

> ⚠️ **Note:** ensure node.js installed on your system, if you dont install it here: https://nodejs.org/en/download 


