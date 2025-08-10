SETUP GUIDE:

- Copy `.env.example` into `.env` 

- Create a database manually inside PhpMyAdmin, name it `lex4ure`, then import the .sql file into the database, the file is located in this root of this project repository.

- Run `composer install`

- Run `npm install`

- Open a terminal and run `npm run dev`

- Open another terminal and run `php -S localhost:8000 -t public`

- Visit `http://localhost:8000`

NB: All punters passwords are the same 'Unlockme123', only their emails are different.
