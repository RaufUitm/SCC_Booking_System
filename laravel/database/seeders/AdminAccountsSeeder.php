<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class AdminAccountsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminAccounts = [
            // Master Admin (Rauf)
            [
                'name' => 'Rauf - Master Admin',
                'email' => 'rauf6821@gmail.com',
                'password' => Hash::make('12345678'),
                'phone' => '0123456789',
                'ic_number' => '990101-01-0001',
                'role' => 'master_admin',
            ],

        ];

        foreach ($adminAccounts as $account) {
            // Check if user exists
            $existingUser = DB::table('users')->where('email', $account['email'])->first();

            if ($existingUser) {
                // Update existing user
                DB::table('users')
                    ->where('email', $account['email'])
                    ->update([
                        'password' => $account['password'],
                        'role' => $account['role'],
                        'district' => $account['district'],
                        'updated_at' => now(),
                    ]);
                echo "Updated: {$account['email']} - {$account['role']}\n";
            } else {
                // Create new user
                DB::table('users')->insert(array_merge($account, [
                    'created_at' => now(),
                    'updated_at' => now(),
                ]));
                echo "Created: {$account['email']} - {$account['role']}\n";
            }
        }

        echo "\n=== Admin Accounts Summary ===\n";
        echo "Master Admin: rauf6821@gmail.com (Full System Access)\n";
        echo "\nPassword for all accounts: 12345678\n";
    }
}
