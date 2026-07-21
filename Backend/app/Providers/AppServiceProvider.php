<?php

namespace App\Providers;

use Illuminate\Support\Facades\Config;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $confPath = base_path('data/conf');

        if (! is_file($confPath)) {
            return;
        }

        $config = [];
        $lines = file($confPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [];

        foreach ($lines as $line) {
            $trimmed = trim($line);

            if ($trimmed === '' || str_starts_with($trimmed, '#')) {
                continue;
            }

            $parts = preg_split('/\s+/', $trimmed, 2);
            if (! is_array($parts) || count($parts) < 2) {
                continue;
            }

            $config[strtolower($parts[0])] = trim($parts[1]);
        }

        if (! isset($config['host'], $config['db'], $config['user'])) {
            return;
        }

        Config::set('database.default', 'mysql');
        Config::set('database.connections.mysql.host', $config['host']);
        Config::set('database.connections.mysql.database', $config['db']);
        Config::set('database.connections.mysql.username', $config['user']);
        Config::set('database.connections.mysql.password', $config['pwd'] ?? '');
    }
}
