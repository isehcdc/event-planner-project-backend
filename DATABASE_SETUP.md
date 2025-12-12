# Database Setup Guide

## Quick Fix for "Database connection error"

### Step 1: Create `.env` File

Create a `.env` file in the `event-planner-backend` folder with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=event_planner
JWT_SECRET=your_secret_key_here_make_it_long_and_random
JWT_EXPIRES_IN=7d
PORT=4000
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password!

### Step 2: Check MySQL is Running

**Windows:**
- Open Services (Win + R → `services.msc`)
- Look for "MySQL" service
- Make sure it's "Running"

**Or check via Command Prompt:**
```bash
mysql --version
```

### Step 3: Create the Database

You need to create the database and tables. Choose one method:

#### Method A: MySQL Command Line

1. Open Command Prompt or PowerShell
2. Login to MySQL:
   ```bash
   mysql -u root -p
   ```
   (Enter your MySQL password when prompted)

3. Run the SQL commands:
   ```sql
   CREATE DATABASE IF NOT EXISTS event_planner;
   USE event_planner;
   
   CREATE TABLE IF NOT EXISTS users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     email VARCHAR(255) NOT NULL UNIQUE,
     password VARCHAR(255) NOT NULL,
     name VARCHAR(100),
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE IF NOT EXISTS events (
     id INT AUTO_INCREMENT PRIMARY KEY,
     user_id INT NOT NULL,
     title VARCHAR(255) NOT NULL,
     description TEXT,
     date DATE,
     time VARCHAR(10),
     location VARCHAR(255),
     guests TEXT, 
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
   );
   ```

4. Exit MySQL:
   ```sql
   exit;
   ```

#### Method B: MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open the file `migrations/init.sql`
4. Execute all the SQL commands

#### Method C: Run SQL File Directly

```bash
mysql -u root -p < migrations/init.sql
```

### Step 4: Test the Connection

Restart your backend server. You should see:
```
✅ Database connected successfully!
   Host: localhost
   Database: event_planner
Server started on port 4000
```

If you see an error, check the troubleshooting section below.

## Common Issues

### Issue 1: "Access denied for user 'root'@'localhost'"

**Solution:**
- Check your MySQL password in the `.env` file
- Try resetting MySQL root password
- Or create a new MySQL user with proper permissions

### Issue 2: "Unknown database 'event_planner'"

**Solution:**
- The database doesn't exist yet
- Run Step 3 above to create the database

### Issue 3: MySQL Service Not Running

**Windows:**
```bash
# Start MySQL service
net start MySQL80
# (or MySQL, MySQL57, etc. - check your service name)
```

**Check service name:**
```bash
sc query | findstr MySQL
```

### Issue 4: Wrong Port

If MySQL is running on a different port (not default 3306), add to `.env`:
```env
DB_PORT=3306
```

And update `src/config/db.js` to include the port in the connection config.

### Issue 5: No Password Set

If your MySQL root user has no password, set in `.env`:
```env
DB_PASSWORD=
```
(Leave it empty)

## Verify Setup

1. ✅ `.env` file exists with correct credentials
2. ✅ MySQL service is running
3. ✅ Database `event_planner` exists
4. ✅ Tables `users` and `events` exist
5. ✅ Backend server shows "Database connected successfully!"

## Still Having Issues?

Check the backend terminal for detailed error messages. The improved error handling will show:
- Database connection errors
- Missing environment variables
- Authentication failures
- Database not found errors

Share the specific error message you see, and we can troubleshoot further!






