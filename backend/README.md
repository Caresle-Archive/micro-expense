# Micro Expenses - Backend

Backend section of the project, build using php, laravel, postgresql and redis.

## Requirements

-   Docker (optional)
-   php
-   Composer

## Gettings started

1. Copy and paste the `.env.example` and rename it like `.env`
2. Set the default values for the `.env` file
3. Start the database instances with docker compose (optional)

```bash
docker compose up -d
```

4. Install the dependencies in the project

```bash
composer install
```

5. Run the migrations

```bash
php artisan migrate
```

6. Run the seeders

```bash
php artisan db:seed
```

7. Run the scripts in the sql folder, they are needed to create a functions and views that
   the app needs

8. Run the serve

```bash
php artisan serve
```
